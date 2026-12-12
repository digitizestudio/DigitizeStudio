"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CLIENT_QUOTES,
  PROJECTS,
  STUDIO_FAQS,
  formatBudget,
  type ServiceGroup,
} from "@/data/studio";
import { BLOG_POSTS } from "@/data/blog";
import { useStudio } from "@/context/StudioContext";
import { Button } from "@/components/Button";
import { TelemetryClock } from "@/components/TelemetryClock";
import { HeroDashboardProof } from "@/components/HeroDashboardProof";
import { TrustStrip } from "@/components/TrustStrip";
import { RoiCalculator } from "@/components/RoiCalculator";
import { LeadershipSection } from "@/components/LeadershipSection";

const GROWTH_PROCESS = [
  {
    step: "01",
    week: "WEEK 01",
    title: "Tracking & Funnel Audit",
    body: "We audit your Meta/Google ad accounts, GA4 & Server GTM setup, and landing drop-offs to pinpoint wasted spend before launching a single campaign.",
  },
  {
    step: "02",
    week: "WEEK 02",
    title: "Channel & Creative Strategy",
    body: "We map buyer-intent keyword clusters, offer positioning, creative testing matrices, and Klaviyo lifecycle flows around your actual contribution margins.",
  },
  {
    step: "03",
    week: "WEEK 03–04",
    title: "Launch & Testing Sprints",
    body: "Consolidated ad architectures, weekly modular ad creative drops, and rapid A/B landing page tests go live with clean server-side CAPI & OCI signal.",
  },
  {
    step: "04",
    week: "ONGOING",
    title: "Scale & Revenue Reporting",
    body: "We scale winning campaigns against real blended MER, nCAC, and CRM closed-won revenue—delivered in one monochrome dashboard every Monday.",
  },
];

export default function HomePage() {
  const { currency, openInquiry } = useStudio();
  const [indexFilter, setIndexFilter] = useState<"all" | ServiceGroup>("all");
  const [activeSlug, setActiveSlug] = useState(PROJECTS[0].slug);
  const [openFaqIndices, setOpenFaqIndices] = useState<number[]>([0, 3]);

  const visibleProjects =
    indexFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.group === indexFilter);

  const previewProject =
    visibleProjects.find((p) => p.slug === activeSlug) ?? visibleProjects[0];

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const allFaqsOpen = openFaqIndices.length === STUDIO_FAQS.length;

  const handleDownloadChecklist = () => {
    const checklist = [
      "DIGITIZE STUDIO — 28-POINT PAID MEDIA, CRO & SERVER TRACKING AUDIT CHECKLIST",
      "=========================================================================",
      "",
      "[A] SERVER-SIDE TRACKING & ATTRIBUTION",
      "01. First-party Server GTM container running on custom subdomain (t.yourdomain.com)",
      "02. Meta CAPI Event Match Quality (EMQ) >= 8.5 with deterministic event_id dedup",
      "03. Google Ads Enhanced Conversions & Offline Conversion Imports (OCI) verified",
      "04. Stripe / Shopify net revenue reconciled against GA4 within 1.5% variance",
      "05. Consent Mode v2 active without breaking attribution on EU traffic",
      "",
      "[B] META & GOOGLE ACCOUNT CONSOLIDATION",
      "06. Campaign consolidation: < 5 active ad sets clearing 50+ weekly conversions",
      "07. Isolated Creative Testing Sandbox (ABO) separated from Advantage+ Scaler",
      "08. 1,000+ negative search terms blocking informational/job-seeker waste",
      "09. Brand defense isolated under manual CPC ceiling",
      "10. Weekly blended MER & new-customer CPA (nCAC) margin guardrails",
      "",
      "[C] CRO & KLAVIYO LIFECYCLE",
      "11. Mobile landing page LCP < 0.9s on throttled 4G in-app browsers",
      "12. Tax/shipping clarity & proof visible above the fold within 5 seconds",
      "13. DMARC/DKIM domain alignment & 90-day unengaged sunsetting active",
      "14. 8 core automated Klaviyo flows measured on strict 5-day click-only window",
      "",
      "Want our senior team to run this 28-point teardown on your live accounts?",
      "Book a 20-min audit: https://digitizestudio.co/contact | digitizestudios@gmail.com",
    ].join("\n");

    const blob = new Blob([checklist], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "digitize-studio-28-point-growth-audit.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* ====================================================================
          1. FULL-WIDTH FLUID EDITORIAL HERO + LIVE DASHBOARD PROOF CONSOLE
         ==================================================================== */}
      <section className="shell" style={{ paddingTop: "clamp(4rem, 5vw, 6.8rem)", paddingBottom: "5.2rem" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "2.4rem",
          }}
        >
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            PERFORMANCE DIGITAL MARKETING &amp; GROWTH PLATFORM
          </span>
          <TelemetryClock tone="dark" suffix="META · GOOGLE · SEO · KLAVIYO" />
        </div>

        <h1 className="t-display" style={{ width: "100%" }}>
          Performance marketing engineered for measurable revenue, not vanity clicks.
        </h1>

        {/* Full-Width 3-Column Marketing Ledger */}
        <div
          className="hero-ledger"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 1.5fr 1.1fr",
            gap: "3.2rem",
            marginTop: "4.4rem",
            paddingTop: "2.8rem",
            borderTop: "1px solid var(--color-hairline)",
            alignItems: "start",
          }}
        >
          {/* Col 1: Core Marketing Channels */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
              GROWTH CHANNELS WE RUN
            </span>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              {[
                ["01", "Meta, Google, YouTube & LinkedIn Ads"],
                ["02", "CRO & High-Converting Landing Funnels"],
                ["03", "Technical & Commercial SEO Acquisition"],
                ["04", "Klaviyo Retention & Server-Side Attribution"],
              ].map(([num, label]) => (
                <li key={num} style={{ display: "flex", gap: "1rem", alignItems: "baseline" }}>
                  <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>{num}</span>
                  <span className="t-body-sm" style={{ color: "var(--color-ink)" }}>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Positioning + Signature Shrinking-Dot Buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <p className="t-body" style={{ margin: 0, color: "var(--color-ink-70)", maxWidth: "56rem" }}>
              Digitize Studio unites senior media buyers, CRO experimenters, SEO strategists, and first-party analytics engineers into one accountable growth unit. Every dollar of spend is tied directly to contribution margin and verified CRM revenue.
            </p>
            <div className="cta-row">
              <Button
                variant="primary"
                rightLabel="FREE AUDIT"
                onClick={() => openInquiry({ subject: "Full-Funnel Growth Audit" })}
              >
                Book growth audit
              </Button>
              <Button href="#calculator" variant="ghost" rightLabel="ROI CALC">
                Estimate revenue lift
              </Button>
            </div>
          </div>

          {/* Col 3: Verified Agency Performance Box */}
          <div
            style={{
              background: "var(--color-white)",
              border: "1px solid var(--color-hairline)",
              borderRadius: "var(--radius-md)",
              padding: "1.8rem",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1.6rem",
            }}
          >
            <div>
              <div style={{ fontSize: "3.2rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--color-ink)", lineHeight: 1.05 }}>
                4.2x
              </div>
              <div className="t-tag" style={{ color: "var(--color-ink-50)", marginTop: "0.4rem" }}>
                AVG BLENDED ROAS
              </div>
            </div>
            <div style={{ borderLeft: "1px solid var(--color-hairline)", paddingLeft: "1.4rem" }}>
              <div style={{ fontSize: "3.2rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--color-ink)", lineHeight: 1.05 }}>
                -34%
              </div>
              <div className="t-tag" style={{ color: "var(--color-ink-50)", marginTop: "0.4rem" }}>
                AVG BLENDED CAC
              </div>
            </div>
            <div
              style={{
                gridColumn: "1 / -1",
                paddingTop: "1.2rem",
                borderTop: "1px solid var(--color-hairline)",
                display: "flex",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>WEEKLY MER LEDGER</span>
              <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>100% DATA OWNERSHIP</span>
            </div>
          </div>
        </div>

        {/* Real Anonymized Interactive Multi-Channel Dashboard Proof */}
        <HeroDashboardProof />
      </section>

      {/* ====================================================================
          2. PUBLIC CLIENT LOGOS & OFFICIAL PLATFORM PARTNER BADGES
         ==================================================================== */}
      <TrustStrip />

      {/* ====================================================================
          3. FULL-WIDTH INTERACTIVE CASE STUDY INDEX + STICKY DOSSIER SPLIT
         ==================================================================== */}
      <section
        className="shell"
        style={{ paddingTop: "7.2rem", paddingBottom: "7.2rem" }}
        aria-label="Verified client case studies"
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1.6rem",
            paddingBottom: "2rem",
            borderBottom: "1px solid var(--color-ink)",
          }}
        >
          <div>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              VERIFIED CAMPAIGN LEDGER · 2026
            </span>
            <h2 className="t-title-xl" style={{ marginTop: "0.6rem" }}>
              Client results across paid, organic &amp; retention
            </h2>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {(
              [
                ["all", `All Results (${PROJECTS.length})`],
                ["acquisition", "Paid & CRO (04)"],
                ["retention", "SEO, Retention & Data (04)"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                className={`ctrl-boxed${indexFilter === val ? " is-active" : ""}`}
                onClick={() => {
                  setIndexFilter(val);
                  const first =
                    val === "all"
                      ? PROJECTS[0]
                      : PROJECTS.find((p) => p.group === val);
                  if (first) setActiveSlug(first.slug);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="work-split"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.55fr) minmax(36rem, 1fr)",
            gap: "3.6rem",
            alignItems: "start",
            marginTop: "0.4rem",
          }}
        >
          {/* Left: Full-Width Interactive Campaign Ledger */}
          <div>
            <div
              className="index-row"
              style={{
                paddingBlock: "1rem",
                pointerEvents: "none",
                color: "var(--color-ink-40)",
              }}
            >
              <span className="t-tag">NO.</span>
              <span className="t-tag">CAMPAIGN / CLIENT</span>
              <span className="t-tag index-row__hide-sm">CHANNEL</span>
              <span className="t-tag">VERIFIED LIFT</span>
              <span className="t-tag index-row__hide-sm" />
            </div>

            {visibleProjects.map((project, idx) => {
              const selected = project.slug === previewProject.slug;
              return (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  onMouseEnter={() => setActiveSlug(project.slug)}
                  onFocus={() => setActiveSlug(project.slug)}
                  className={`index-row${selected ? " is-selected" : ""}`}
                >
                  <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div
                      className="t-subtitle"
                      style={{
                        fontSize: "1.85rem",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {project.shortTitle}
                    </div>
                    <div className="t-eyebrow" style={{ color: "var(--color-ink-50)", marginTop: "0.2rem" }}>
                      {project.client} · {project.sector}
                    </div>
                  </div>
                  <span className="t-body-sm index-row__hide-sm" style={{ color: "var(--color-ink-70)" }}>
                    {project.category}
                  </span>
                  <span
                    className="t-mono"
                    style={{
                      color: "var(--color-ink)",
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {project.headlineMetric}
                  </span>
                  <span className="t-mono index-row__hide-sm" style={{ color: selected ? "var(--color-ink)" : "var(--color-ink-30)" }}>
                    →
                  </span>
                </Link>
              );
            })}

            <div style={{ marginTop: "2.4rem" }}>
              <Button href="/work" variant="secondary" rightLabel="GRID / LEDGER">
                Browse all 08 case studies
              </Button>
            </div>
          </div>

          {/* Right: Sticky Live Campaign Dossier */}
          <aside
            className="dossier-sticky"
            style={{
              position: "sticky",
              top: "8.8rem",
              marginTop: "1.2rem",
              background: "var(--color-white)",
              border: "1px solid var(--color-hairline)",
              borderRadius: "var(--radius-lg)",
              padding: "2.4rem",
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                {previewProject.refCode} · {previewProject.categoryTag}
              </span>
              <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                {previewProject.timelineWeeks} WKS · {previewProject.year}
              </span>
            </div>

            <div
              style={{
                background: "var(--color-bg)",
                border: "1px solid var(--color-hairline)",
                borderRadius: "var(--radius-md)",
                padding: "1.8rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.6rem",
              }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem" }}>
                <div>
                  <div style={{ fontSize: "3.4rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--color-ink)", lineHeight: 1 }}>
                    {previewProject.visual.primaryMetric}
                  </div>
                  <div className="t-tag" style={{ color: "var(--color-ink-50)", marginTop: "0.4rem" }}>
                    {previewProject.visual.primaryMetricLabel}
                  </div>
                </div>
                <div style={{ borderLeft: "1px solid var(--color-hairline)", paddingLeft: "1.2rem" }}>
                  <div style={{ fontSize: "3.4rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--color-ink)", lineHeight: 1 }}>
                    {previewProject.visual.secondaryMetric}
                  </div>
                  <div className="t-tag" style={{ color: "var(--color-ink-50)", marginTop: "0.4rem" }}>
                    {previewProject.visual.secondaryMetricLabel}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: "0.5rem",
                  height: "6.4rem",
                  paddingTop: "1rem",
                  borderTop: "1px solid var(--color-hairline)",
                }}
                aria-hidden="true"
              >
                {previewProject.visual.chartBars.map((bar, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${bar}%`,
                      background:
                        i >= previewProject.visual.chartBars.length - 2
                          ? "var(--color-ink)"
                          : "rgba(0,0,0,0.14)",
                      borderRadius: "0.2rem",
                      transition: "height 280ms ease",
                    }}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="t-title-l" style={{ fontSize: "2.4rem" }}>
                {previewProject.title}
              </h3>
              <p className="t-body-sm" style={{ color: "var(--color-ink-70)", marginTop: "0.8rem", lineHeight: 1.5 }}>
                {previewProject.summary}
              </p>
            </div>

            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {previewProject.highlights.map((h) => (
                <li
                  key={h}
                  className="t-body-sm"
                  style={{ display: "flex", gap: "0.8rem", alignItems: "baseline", color: "var(--color-ink-70)" }}
                >
                  <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>—</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem", paddingTop: "1.2rem", borderTop: "1px solid var(--color-hairline)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                  STARTING ENGAGEMENT
                </span>
                <span className="t-mono" style={{ color: "var(--color-ink)", fontWeight: 700 }}>
                  FROM {formatBudget(previewProject.startingUsd, currency)}
                </span>
              </div>
              <Button href={`/work/${previewProject.slug}`} variant="primary" block rightLabel="READ">
                Read full case study
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {/* ====================================================================
          4. INTERACTIVE ROI / MER REVENUE LIFT CALCULATOR
         ==================================================================== */}
      <RoiCalculator />

      {/* ====================================================================
          5. TWO-TRACK DIGITAL MARKETING SERVICE MATRIX
         ==================================================================== */}
      <section
        id="services"
        style={{
          background: "var(--color-white)",
          borderTop: "1px solid var(--color-hairline)",
          borderBottom: "1px solid var(--color-hairline)",
          paddingBlock: "7.2rem",
        }}
      >
        <div className="shell">
          <div style={{ marginBottom: "4rem", maxWidth: "88rem" }}>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              DIGITAL MARKETING SERVICES · FULL-FUNNEL ARCHITECTURE
            </span>
            <h2 className="t-title-xl" style={{ marginTop: "0.8rem" }}>
              Acquisition that scales profitably, paired with retention that compounds LTV.
            </h2>
          </div>

          <div
            className="tracks-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "2.4rem",
            }}
          >
            {/* Track 01: Paid Acquisition & CRO */}
            <div
              style={{
                background: "var(--color-bg)",
                border: "1px solid var(--color-hairline)",
                borderRadius: "var(--radius-lg)",
                padding: "2.8rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "2.4rem",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "1.6rem", borderBottom: "1px solid var(--color-hairline)" }}>
                  <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                    PILLAR 01 / PAID MEDIA &amp; CONVERSION
                  </span>
                  <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                    DEMAND CAPTURE &amp; SCALE
                  </span>
                </div>
                <h3 className="t-title-l" style={{ marginTop: "2rem" }}>
                  Disciplined media buying &amp; high-converting funnels
                </h3>
                <p className="t-body" style={{ color: "var(--color-ink-70)", marginTop: "1rem" }}>
                  We run lean, margin-guarded ad accounts across Meta, Google, YouTube, and LinkedIn—paired directly with landing page A/B testing so every click converts higher.
                </p>

                <dl style={{ margin: "2.4rem 0 0" }}>
                  {[
                    ["PM1 · Paid Social", "Meta & TikTok scaling, creative testing sandboxes & cost-cap bidding"],
                    ["PM2 · Google Ads", "Exact-match Search, Shopping PMax & HubSpot offline conversion bidding"],
                    ["PM3 · CRO Funnels", "Landing teardowns, checkout optimization & 2 A/B experiments every 14 days"],
                    ["PM4 · B2B LinkedIn", "Named-account ABM campaigns, executive ads & sales-synced pipeline"],
                  ].map(([title, desc]) => (
                    <div
                      key={title}
                      className="track-spec-row"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "16rem 1fr",
                        gap: "1.2rem",
                        paddingBlock: "1.2rem",
                        borderTop: "1px solid var(--color-hairline)",
                      }}
                    >
                      <dt className="t-eyebrow" style={{ color: "var(--color-ink)" }}>{title}</dt>
                      <dd className="t-body-sm" style={{ margin: 0, color: "var(--color-ink-70)" }}>{desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <Button
                href="/work?group=acquisition"
                variant="primary"
                block
                rightLabel={`FROM ${formatBudget(3200, currency)}`}
              >
                Explore paid &amp; CRO results
              </Button>
            </div>

            {/* Track 02: Organic, Retention & Attribution */}
            <div
              style={{
                background: "var(--color-bg)",
                border: "1px solid var(--color-hairline)",
                borderRadius: "var(--radius-lg)",
                padding: "2.8rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "2.4rem",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "1.6rem", borderBottom: "1px solid var(--color-hairline)" }}>
                  <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                    PILLAR 02 / ORGANIC, RETENTION &amp; DATA
                  </span>
                  <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                    COMPOUNDING LTV &amp; SIGNAL
                  </span>
                </div>
                <h3 className="t-title-l" style={{ marginTop: "2rem" }}>
                  Owned channels, paid creative &amp; first-party tracking
                </h3>
                <p className="t-body" style={{ color: "var(--color-ink-70)", marginTop: "1rem" }}>
                  Lower your blended CAC permanently with commercial SEO, automated Klaviyo email/SMS revenue, modular ad creative, and accurate server-side attribution.
                </p>

                <dl style={{ margin: "2.4rem 0 0" }}>
                  {[
                    ["OG1 · Tech SEO", "Crawl hygiene, buyer-intent search hubs, schema & editorial authority"],
                    ["OG2 · Klaviyo CRM", "8 automated lifecycle flows, deliverability repair & SMS revenue"],
                    ["OG3 · Ad Creative", "Review-mined UGC scripts, hook testing & clean comparison statics"],
                    ["OG4 · Attribution", "First-party Server GTM, Meta CAPI, GA4 & Stripe MER reconciliation"],
                  ].map(([title, desc]) => (
                    <div
                      key={title}
                      className="track-spec-row"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "16rem 1fr",
                        gap: "1.2rem",
                        paddingBlock: "1.2rem",
                        borderTop: "1px solid var(--color-hairline)",
                      }}
                    >
                      <dt className="t-eyebrow" style={{ color: "var(--color-ink)" }}>{title}</dt>
                      <dd className="t-body-sm" style={{ margin: 0, color: "var(--color-ink-70)" }}>{desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <Button
                href="/work?group=retention"
                variant="secondary"
                block
                rightLabel={`FROM ${formatBudget(2800, currency)}`}
              >
                Explore SEO, retention &amp; data
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. SENIOR LEADERSHIP & CORE OPERATORS (FOUNDER + TEAM CREDENTIALS)
         ==================================================================== */}
      <LeadershipSection />

      {/* ====================================================================
          7. FULL-WIDTH 4-PHASE GROWTH OPERATING SYSTEM
         ==================================================================== */}
      <section id="process" className="shell" style={{ paddingBlock: "7.2rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1.6rem", marginBottom: "3.6rem" }}>
          <div>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              GROWTH OPERATING SYSTEM
            </span>
            <h2 className="t-title-xl" style={{ marginTop: "0.6rem" }}>
              Four disciplined phases from broken pixels to profitable scale
            </h2>
          </div>
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            MONDAY MER REPORTS · DIRECT SLACK CHANNEL
          </span>
        </div>

        <div
          className="process-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            borderTop: "1px solid var(--color-ink)",
          }}
        >
          {GROWTH_PROCESS.map((s, idx) => (
            <div
              key={s.step}
              className="process-cell"
              style={{
                padding: "2.4rem 2.4rem 2.4rem 0",
                paddingLeft: idx === 0 ? "0" : "2.4rem",
                borderLeft: idx === 0 ? "none" : "1px solid var(--color-hairline)",
                borderBottom: "1px solid var(--color-hairline)",
                display: "flex",
                flexDirection: "column",
                gap: "1.4rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="t-title-l">{s.step}</span>
                <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>{s.week}</span>
              </div>
              <h3 className="t-subtitle">{s.title}</h3>
              <p className="t-body-sm" style={{ color: "var(--color-ink-70)", margin: 0, lineHeight: 1.5 }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          8. FULL-WIDTH MONOCHROME CLIENT QUOTES LEDGER (#F0F0F0 Band)
         ==================================================================== */}
      <section
        style={{
          background: "var(--color-band-soft)",
          borderTop: "1px solid var(--color-hairline)",
          borderBottom: "1px solid var(--color-hairline)",
          paddingBlock: "6.4rem",
        }}
      >
        <div className="shell">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3.2rem" }}>
            <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
              VERIFIED PARTNER OUTCOMES
            </span>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
              FOUNDERS &amp; HEADS OF GROWTH
            </span>
          </div>

          <div
            className="quotes-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "2.4rem",
            }}
          >
            {CLIENT_QUOTES.map((q) => (
              <blockquote
                key={q.company}
                style={{
                  margin: 0,
                  background: "var(--color-white)",
                  border: "1px solid var(--color-hairline)",
                  borderRadius: "var(--radius-md)",
                  padding: "2.4rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "2rem",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                  <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>{q.company}</span>
                  <span
                    className="t-tag"
                    style={{
                      padding: "0.3rem 0.6rem",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--color-bg)",
                      color: "var(--color-ink)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {q.metric}
                  </span>
                </div>
                <p className="t-body" style={{ margin: 0, color: "var(--color-ink)" }}>
                  &ldquo;{q.quote}&rdquo;
                </p>
                <footer className="t-eyebrow" style={{ color: "var(--color-ink-50)", paddingTop: "1.2rem", borderTop: "1px solid var(--color-hairline)" }}>
                  {q.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          9. GROWTH JOURNAL + FREE 28-POINT AUDIT CHECKLIST
         ==================================================================== */}
      <section className="shell" style={{ paddingTop: "7.2rem" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1.6rem",
            paddingBottom: "2rem",
            borderBottom: "1px solid var(--color-ink)",
          }}
        >
          <div>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              INSIGHTS &amp; PLAYBOOKS · FREE RESOURCES
            </span>
            <h2 className="t-title-xl" style={{ marginTop: "0.6rem" }}>
              Playbooks from active ad accounts &amp; funnels
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            <Button variant="secondary" rightLabel="FREE .TXT" onClick={handleDownloadChecklist}>
              28-point audit checklist
            </Button>
            <Button href="/blog" variant="ghost" rightLabel="06 NOTES">
              All journal posts
            </Button>
          </div>
        </div>

        <div
          className="quotes-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "2.4rem",
            marginTop: "2.8rem",
          }}
        >
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              style={{
                background: "var(--color-white)",
                border: "1px solid var(--color-hairline)",
                borderRadius: "var(--radius-md)",
                padding: "2.4rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "1.8rem",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                  <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                    {post.code} · {post.category}
                  </span>
                  <span className="t-tag" style={{ color: "var(--color-ink-40)" }}>
                    {post.readTime}
                  </span>
                </div>
                <h3 className="t-subtitle" style={{ marginTop: "1.2rem", lineHeight: 1.3 }}>
                  {post.title}
                </h3>
                <p className="t-body-sm" style={{ color: "var(--color-ink-70)", marginTop: "0.8rem" }}>
                  {post.excerpt}
                </p>
              </div>
              <span className="t-eyebrow link-underline" style={{ color: "var(--color-ink)" }}>
                READ NOTE →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ====================================================================
          10. ENHANCED FAQ SECTION (MULTI-EXPAND + SPRINT VS RETAINER TABLE)
         ==================================================================== */}
      <section id="faq" className="shell" style={{ paddingTop: "7.2rem" }}>
        <div
          className="faq-split"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.85fr)",
            gap: "4.8rem",
            alignItems: "start",
          }}
        >
          <div>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              FREQUENT QUESTIONS
            </span>
            <h2 className="t-title-l" style={{ marginTop: "0.8rem" }}>
              How we manage spend, attribution, and pricing
            </h2>
            <p className="t-body-sm" style={{ color: "var(--color-ink-70)", marginTop: "1rem", maxWidth: "40rem", lineHeight: 1.55 }}>
              Direct answers on channel coverage, 100% ad account ownership, and fixed sprints vs. monthly retainers.
            </p>
            <div className="cta-row" style={{ marginTop: "2rem" }}>
              <Button
                variant="secondary"
                onClick={() =>
                  setOpenFaqIndices(allFaqsOpen ? [] : STUDIO_FAQS.map((_, i) => i))
                }
              >
                {allFaqsOpen ? "Collapse all answers" : "Expand all answers"}
              </Button>
              <Button variant="ghost" onClick={() => openInquiry({ subject: "Marketing Question via FAQ" })}>
                Ask a strategist
              </Button>
            </div>
          </div>

          <div>
            {STUDIO_FAQS.map((item, idx) => {
              const isOpen = openFaqIndices.includes(idx);
              const isPricingItem = idx === STUDIO_FAQS.length - 1;
              return (
                <div
                  key={item.q}
                  style={{
                    borderTop: "1px solid var(--color-hairline)",
                    borderBottom: idx === STUDIO_FAQS.length - 1 ? "1px solid var(--color-hairline)" : "none",
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "1.6rem",
                      paddingBlock: "2rem",
                      background: "transparent",
                      border: 0,
                      cursor: "pointer",
                      textAlign: "left",
                      color: "var(--color-ink)",
                    }}
                  >
                    <span className="t-subtitle" style={{ fontSize: "1.85rem" }}>
                      {item.q}
                    </span>
                    <span className="t-mono" style={{ fontSize: "2.2rem", color: "var(--color-ink-50)" }}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen ? (
                    <div style={{ paddingBottom: "2.4rem" }}>
                      <p className="t-body" style={{ margin: 0, color: "var(--color-ink-70)", maxWidth: "78rem" }}>
                        {item.a}
                      </p>

                      {isPricingItem ? (
                        <div
                          className="pricing-compare-grid"
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "1.6rem",
                            marginTop: "2rem",
                          }}
                        >
                          <div
                            style={{
                              background: "var(--color-white)",
                              border: "1px solid var(--color-hairline)",
                              borderRadius: "var(--radius-md)",
                              padding: "1.8rem",
                            }}
                          >
                            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                              OPTION A · FIXED SPRINT (ONE-TIME)
                            </span>
                            <div className="t-subtitle" style={{ marginTop: "0.6rem" }}>
                              {formatBudget(2800, currency)} – {formatBudget(4200, currency)}
                            </div>
                            <p className="t-body-sm" style={{ color: "var(--color-ink-70)", margin: "0.6rem 0 0" }}>
                              3–6 weeks. Ideal for Server GTM/CAPI setup, Klaviyo 8-flow lifecycle build, or a CRO &amp; SEO foundation with 100% handoff.
                            </p>
                          </div>

                          <div
                            style={{
                              background: "var(--color-ink)",
                              color: "var(--color-white)",
                              borderRadius: "var(--radius-md)",
                              padding: "1.8rem",
                            }}
                          >
                            <span className="t-eyebrow" style={{ color: "var(--color-accent)" }}>
                              OPTION B · MONTHLY GROWTH RETAINER
                            </span>
                            <div className="t-subtitle" style={{ color: "#FFFFFF", marginTop: "0.6rem" }}>
                              {formatBudget(3500, currency)} – {formatBudget(7500, currency)} / mo
                            </div>
                            <p className="t-body-sm" style={{ color: "rgba(255,255,255,0.75)", margin: "0.6rem 0 0" }}>
                              30-day rolling notice, zero annual lock-in. Ongoing Meta/Google/LinkedIn scaling, weekly creative sprints, A/B testing &amp; Monday MER reporting.
                            </p>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 1024px) {
          .hero-ledger,
          .work-split,
          .tracks-grid,
          .quotes-grid,
          .faq-split {
            grid-template-columns: 1fr !important;
          }
          .dossier-sticky {
            position: static !important;
          }
          .process-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .process-cell {
            padding-left: 0 !important;
            border-left: none !important;
          }
        }
        @media (max-width: 640px) {
          .process-grid,
          .pricing-compare-grid,
          .track-spec-row {
            grid-template-columns: 1fr !important;
            gap: 0.4rem !important;
          }
        }
      `}</style>
    </>
  );
}
