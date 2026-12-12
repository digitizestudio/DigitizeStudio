"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  PROJECTS,
  formatBudget,
  type MarketingCaseStudy,
} from "@/data/studio";
import { useStudio } from "@/context/StudioContext";
import { Button } from "./Button";

interface CaseStudyClientProps {
  project: MarketingCaseStudy;
}

type CanvasTab = "metrics" | "blueprint" | "logs";

export function CaseStudyClient({ project }: CaseStudyClientProps) {
  const { currency, openInquiry } = useStudio();
  const [canvasTab, setCanvasTab] = useState<CanvasTab>("metrics");

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const specRows = [
    { label: "Active Channels", value: project.specs.channels },
    { label: "Growth Strategy", value: project.specs.strategy },
    { label: "Creative & Messaging", value: project.specs.creative },
    { label: "Attribution & Signal", value: project.specs.attribution },
    { label: "Testing Cadence", value: project.specs.cadence },
    { label: "Client Deliverables", value: project.specs.deliverables },
  ];

  const handleDownloadBrief = () => {
    const text = [
      `DIGITIZE STUDIO — DIGITAL MARKETING CASE STUDY & PLAYBOOK`,
      `Ref: ${project.refCode} (${project.modelCode})`,
      `Campaign: ${project.title}`,
      `Client: ${project.client} (${project.sector})`,
      `Sprint / Program Window: ${project.timelineWeeks} weeks`,
      `Starting Engagement: ${formatBudget(project.startingUsd, currency)}`,
      `Primary Outcome: ${project.headlineMetric}`,
      ``,
      `EXECUTIVE SUMMARY`,
      project.summary,
      ``,
      `CHANNEL & ATTRIBUTION PLAYBOOK`,
      ...specRows.map((r) => `- ${r.label}: ${r.value}`),
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${project.slug}-playbook.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <article className="shell" style={{ paddingTop: "clamp(3.6rem, 5vw, 5.6rem)" }}>
      {/* 1. FULL-WIDTH CAMPAIGN MONOGRAPH HEADER */}
      <header>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <Link href="/work" className="t-eyebrow link-underline" style={{ color: "var(--color-ink)" }}>
            ← BACK TO CASE STUDIES
          </Link>
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            {project.refCode} · {project.sector} · {project.year}
          </span>
        </div>

        <h1 className="t-display" style={{ marginTop: "2rem" }}>
          {project.title}
        </h1>

        <p className="t-body" style={{ color: "var(--color-ink-70)", maxWidth: "78rem", marginTop: "1.6rem", fontSize: "1.8rem" }}>
          {project.summary}
        </p>

        {/* 4-Column Hairline Campaign Metadata Strip */}
        <dl
          className="meta-strip"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "2rem",
            margin: "3.6rem 0 0",
            paddingBlock: "2rem",
            borderTop: "1px solid var(--color-ink)",
            borderBottom: "1px solid var(--color-hairline)",
          }}
        >
          <div>
            <dt className="t-tag" style={{ color: "var(--color-ink-40)" }}>CLIENT</dt>
            <dd className="t-subtitle" style={{ margin: "0.5rem 0 0" }}>{project.client}</dd>
          </div>
          <div>
            <dt className="t-tag" style={{ color: "var(--color-ink-40)" }}>GROWTH CHANNEL</dt>
            <dd className="t-subtitle" style={{ margin: "0.5rem 0 0" }}>{project.category}</dd>
          </div>
          <div>
            <dt className="t-tag" style={{ color: "var(--color-ink-40)" }}>EXECUTION WINDOW</dt>
            <dd className="t-subtitle" style={{ margin: "0.5rem 0 0" }}>{project.timelineWeeks} Weeks</dd>
          </div>
          <div>
            <dt className="t-tag" style={{ color: "var(--color-ink-40)" }}>VERIFIED LIFT</dt>
            <dd className="t-subtitle" style={{ margin: "0.5rem 0 0" }}>{project.headlineMetric}</dd>
          </div>
        </dl>
      </header>

      {/* 2. FULL-WIDTH CAMPAIGN INSPECTION CANVAS */}
      <section
        style={{
          marginTop: "3.6rem",
          background: "var(--color-white)",
          border: "1px solid var(--color-hairline)",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1.2rem",
            padding: "1.4rem 2rem",
            borderBottom: "1px solid var(--color-hairline)",
            background: "var(--color-bg)",
          }}
        >
          <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
            CAMPAIGN TELEMETRY · {project.visual.modeLabel}
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {(
              [
                ["metrics", "01 / Campaign Performance"],
                ["blueprint", "02 / Funnel Blueprint"],
                ["logs", "03 / Channel & Attribution Logs"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`ctrl-boxed${canvasTab === id ? " is-active" : ""}`}
                onClick={() => setCanvasTab(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: "clamp(2rem, 3vw, 4rem)" }}>
          {canvasTab === "metrics" ? (
            <div
              className="canvas-metrics"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1.6fr",
                gap: "3.6rem",
                alignItems: "end",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "2.4rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                  <div>
                    <div style={{ fontSize: "clamp(3.2rem, 3.8vw, 5.2rem)", fontWeight: 700, letterSpacing: "-0.035em", color: "var(--color-ink)", lineHeight: 1 }}>
                      {project.visual.primaryMetric}
                    </div>
                    <div className="t-eyebrow" style={{ color: "var(--color-ink-50)", marginTop: "0.6rem" }}>
                      {project.visual.primaryMetricLabel}
                    </div>
                  </div>
                  <div style={{ borderLeft: "1px solid var(--color-hairline)", paddingLeft: "2rem" }}>
                    <div style={{ fontSize: "clamp(3.2rem, 3.8vw, 5.2rem)", fontWeight: 700, letterSpacing: "-0.035em", color: "var(--color-ink)", lineHeight: 1 }}>
                      {project.visual.secondaryMetric}
                    </div>
                    <div className="t-eyebrow" style={{ color: "var(--color-ink-50)", marginTop: "0.6rem" }}>
                      {project.visual.secondaryMetricLabel}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: "1.2rem",
                    paddingTop: "2rem",
                    borderTop: "1px solid var(--color-hairline)",
                  }}
                >
                  {project.visual.gridCells.map((cell) => (
                    <div key={cell.code}>
                      <div className="t-tag" style={{ color: "var(--color-ink-40)" }}>{cell.code}</div>
                      <div className="t-subtitle" style={{ marginTop: "0.3rem" }}>{cell.value}</div>
                      <div className="t-tag" style={{ color: "var(--color-ink-50)", marginTop: "0.2rem" }}>{cell.note}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  background: "var(--color-bg)",
                  border: "1px solid var(--color-hairline)",
                  borderRadius: "var(--radius-md)",
                  padding: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.2rem",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="t-tag" style={{ color: "var(--color-ink-50)" }}>
                    WEEK-OVER-WEEK REVENUE &amp; EFFICIENCY TRAJECTORY
                  </span>
                  <span className="t-tag" style={{ color: "var(--color-ink)" }}>
                    VERIFIED ACCOUNT DATA
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: "0.8rem",
                    height: "15rem",
                    paddingTop: "1rem",
                  }}
                  aria-hidden="true"
                >
                  {project.visual.chartBars.map((val, idx) => (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        height: `${val}%`,
                        background:
                          idx >= project.visual.chartBars.length - 2
                            ? "var(--color-ink)"
                            : "rgba(0,0,0,0.14)",
                        borderRadius: "0.3rem",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {canvasTab === "blueprint" ? (
            <svg
              viewBox="0 0 900 260"
              width="100%"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Digital marketing funnel architecture diagram"
              style={{ display: "block" }}
            >
              <rect x="20" y="46" width="230" height="168" rx="6" stroke="#000000" strokeWidth="1.2" fill="#F6F6F6" />
              <text x="38" y="76" fill="#000000" fontFamily="JetBrains Mono, monospace" fontSize="11">01 / TRAFFIC &amp; CREATIVE</text>
              <line x1="38" y1="90" x2="232" y2="90" stroke="rgba(0,0,0,0.15)" />
              <text x="38" y="118" fill="rgba(0,0,0,0.75)" fontFamily="Helvetica Neue, sans-serif" fontSize="12">{project.channelTag}</text>
              <text x="38" y="140" fill="rgba(0,0,0,0.75)" fontFamily="Helvetica Neue, sans-serif" fontSize="12">Modular Hook Testing</text>
              <text x="38" y="186" fill="#000000" fontFamily="JetBrains Mono, monospace" fontSize="11">{project.visual.primaryMetric} {project.visual.primaryMetricLabel}</text>

              <line x1="250" y1="130" x2="330" y2="130" stroke="#000000" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx="330" cy="130" r="3.5" fill="#000000" />

              <rect x="335" y="34" width="230" height="192" rx="6" stroke="#000000" strokeWidth="1.2" fill="#FFFFFF" />
              <text x="353" y="64" fill="#000000" fontFamily="JetBrains Mono, monospace" fontSize="11">02 / FUNNEL &amp; LIFECYCLE</text>
              <line x1="353" y1="78" x2="547" y2="78" stroke="rgba(0,0,0,0.15)" />
              <text x="353" y="106" fill="rgba(0,0,0,0.75)" fontFamily="Helvetica Neue, sans-serif" fontSize="12">Intent-Matched Landers</text>
              <text x="353" y="128" fill="rgba(0,0,0,0.75)" fontFamily="Helvetica Neue, sans-serif" fontSize="12">A/B Offer &amp; Cart Tests</text>
              <text x="353" y="150" fill="rgba(0,0,0,0.75)" fontFamily="Helvetica Neue, sans-serif" fontSize="12">Klaviyo Email &amp; SMS</text>
              <text x="353" y="198" fill="#000000" fontFamily="JetBrains Mono, monospace" fontSize="11">{project.visual.secondaryMetric} {project.visual.secondaryMetricLabel}</text>

              <line x1="565" y1="130" x2="645" y2="130" stroke="#000000" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx="645" cy="130" r="3.5" fill="#000000" />

              <rect x="650" y="46" width="230" height="168" rx="6" stroke="#000000" strokeWidth="1.2" fill="#000000" />
              <text x="668" y="76" fill="#AFFF00" fontFamily="JetBrains Mono, monospace" fontSize="11">03 / ATTRIBUTION &amp; MER</text>
              <line x1="668" y1="90" x2="862" y2="90" stroke="rgba(255,255,255,0.2)" />
              <text x="668" y="118" fill="#FFFFFF" fontFamily="Helvetica Neue, sans-serif" fontSize="12">Server GTM + Meta CAPI</text>
              <text x="668" y="140" fill="rgba(255,255,255,0.75)" fontFamily="Helvetica Neue, sans-serif" fontSize="12">CRM / Revenue Feedback</text>
              <text x="668" y="186" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="11">{project.headlineMetric}</text>
            </svg>
          ) : null}

          {canvasTab === "logs" ? (
            <div
              style={{
                background: "#0E0E0E",
                color: "#FFFFFF",
                borderRadius: "var(--radius-md)",
                padding: "2.4rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.4rem",
              }}
            >
              {project.focusSlides.map((slide, idx) => (
                <div
                  key={slide.tab}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "18rem 1fr auto",
                    gap: "1.6rem",
                    alignItems: "center",
                    paddingBottom: idx === project.focusSlides.length - 1 ? 0 : "1.2rem",
                    borderBottom:
                      idx === project.focusSlides.length - 1
                        ? "none"
                        : "1px solid rgba(255,255,255,0.12)",
                  }}
                  className="log-row"
                >
                  <span className="t-eyebrow" style={{ color: "#AFFF00" }}>
                    0{idx + 1} · {slide.tab}
                  </span>
                  <code className="t-mono" style={{ color: "rgba(255,255,255,0.88)" }}>
                    {slide.logSnippet}
                  </code>
                  <span className="t-eyebrow" style={{ color: "rgba(255,255,255,0.55)" }}>
                    {slide.metric}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* 3. FULL-WIDTH 2-COLUMN EDITORIAL MONOGRAPH BODY */}
      <div
        className="monograph-body"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(26rem, 0.34fr) minmax(0, 1fr)",
          gap: "4.8rem",
          marginTop: "6.4rem",
          alignItems: "start",
        }}
      >
        <aside
          className="monograph-aside"
          style={{
            position: "sticky",
            top: "8.4rem",
            display: "flex",
            flexDirection: "column",
            gap: "2.4rem",
          }}
        >
          <nav aria-label="Case study sections" style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
              CASE STUDY INDEX
            </span>
            {[
              ["#sec-deliverables", "01 / Key Growth Levers"],
              ["#sec-specs", "02 / Channel Playbook"],
              ["#sec-deepdive", "03 / Execution Teardown"],
              ["#sec-outcomes", "04 / Verified Metrics"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="t-mono"
                style={{
                  color: "var(--color-ink-70)",
                  paddingBlock: "0.4rem",
                  borderBottom: "1px solid var(--color-hairline)",
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          <div
            style={{
              background: "var(--color-white)",
              border: "1px solid var(--color-hairline)",
              borderRadius: "var(--radius-md)",
              padding: "2rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.4rem",
            }}
          >
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              SCALE THIS CHANNEL
            </span>
            <div>
              <div className="t-title-l">
                From {formatBudget(project.startingUsd, currency)}
              </div>
              <div className="t-eyebrow" style={{ color: "var(--color-ink-50)", marginTop: "0.3rem" }}>
                {project.timelineWeeks}-WEEK SPRINT OR RETAINER
              </div>
            </div>
            <Button
              variant="primary"
              block
              onClick={() =>
                openInquiry({
                  subject: `Similar to ${project.shortTitle} (${project.modelCode})`,
                  budgetHint: `From ${formatBudget(project.startingUsd, currency)}`,
                })
              }
            >
              Audit my channel
            </Button>
            <Button variant="ghost" block onClick={handleDownloadBrief}>
              Download playbook (.txt)
            </Button>
          </div>
        </aside>

        <div style={{ display: "flex", flexDirection: "column", gap: "6.4rem" }}>
          <section id="sec-deliverables">
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              01 / WHAT WE EXECUTED
            </span>
            <h2 className="t-title-l" style={{ marginTop: "0.8rem" }}>
              Core growth levers deployed
            </h2>
            <div
              className="deliv-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "1.6rem",
                marginTop: "2.4rem",
              }}
            >
              {project.highlights.map((item, idx) => (
                <div
                  key={item}
                  style={{
                    background: "var(--color-white)",
                    border: "1px solid var(--color-hairline)",
                    borderRadius: "var(--radius-md)",
                    padding: "1.8rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
                    LEVER 0{idx + 1}
                  </span>
                  <p className="t-body-sm" style={{ margin: 0, color: "var(--color-ink)", lineHeight: 1.5 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="sec-specs">
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              02 / CHANNEL PLAYBOOK
            </span>
            <h2 className="t-title-l" style={{ marginTop: "0.8rem" }}>
              Channels, creative, attribution &amp; cadence
            </h2>
            <dl style={{ margin: "2.4rem 0 0" }}>
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="spec-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "18rem 1fr",
                    gap: "2rem",
                    paddingBlock: "1.6rem",
                    borderTop: "1px solid var(--color-hairline)",
                  }}
                >
                  <dt className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>{row.label}</dt>
                  <dd className="t-body" style={{ margin: 0, color: "var(--color-ink)" }}>{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="sec-deepdive">
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              03 / EXECUTION TEARDOWN
            </span>
            <h2 className="t-title-l" style={{ marginTop: "0.8rem" }}>
              Four growth decisions that drove the lift
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.6rem", marginTop: "2.4rem" }}>
              {project.focusSlides.map((slide, idx) => (
                <div
                  key={slide.tab}
                  style={{
                    background: "var(--color-white)",
                    border: "1px solid var(--color-hairline)",
                    borderRadius: "var(--radius-md)",
                    padding: "2.4rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                    <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                      0{idx + 1} · {slide.tab}
                    </span>
                    <span
                      className="t-tag"
                      style={{
                        padding: "0.3rem 0.7rem",
                        borderRadius: "var(--radius-sm)",
                        background: "var(--color-ink)",
                        color: "var(--color-white)",
                      }}
                    >
                      {slide.metric}
                    </span>
                  </div>
                  <h3 className="t-subtitle" style={{ fontSize: "2.2rem" }}>
                    {slide.heading}
                  </h3>
                  <p className="t-body" style={{ margin: 0, color: "var(--color-ink-70)" }}>
                    {slide.body}
                  </p>
                  <div
                    className="t-mono"
                    style={{
                      marginTop: "0.4rem",
                      padding: "1rem 1.2rem",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--color-bg)",
                      border: "1px solid var(--color-hairline)",
                      color: "var(--color-ink)",
                      fontSize: "1.3rem",
                      overflowX: "auto",
                    }}
                  >
                    {slide.logSnippet}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="sec-outcomes">
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              04 / VERIFIED METRICS
            </span>
            <h2 className="t-title-l" style={{ marginTop: "0.8rem" }}>
              Account-verified commercial benchmarks
            </h2>
            <div
              className="outcomes-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "1.4rem",
                marginTop: "2.4rem",
              }}
            >
              {project.outcomeCards.map((card) => (
                <div
                  key={card.label}
                  style={{
                    background: "var(--color-white)",
                    border: "1px solid var(--color-hairline)",
                    borderRadius: "var(--radius-md)",
                    padding: "1.8rem",
                  }}
                >
                  <div className="t-tag" style={{ color: "var(--color-ink-40)" }}>{card.label}</div>
                  <div className="t-title-l" style={{ marginTop: "0.6rem" }}>{card.value}</div>
                  <div className="t-body-sm" style={{ color: "var(--color-ink-50)", marginTop: "0.4rem" }}>{card.sub}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* 4. PREVIOUS / NEXT CASE STUDY PAGER */}
      <nav
        aria-label="Case study pagination"
        className="pager-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2.4rem",
          marginTop: "7.2rem",
          paddingTop: "3.2rem",
          borderTop: "1px solid var(--color-ink)",
        }}
      >
        <Link
          href={`/work/${prevProject.slug}`}
          style={{
            padding: "2rem",
            background: "var(--color-white)",
            border: "1px solid var(--color-hairline)",
            borderRadius: "var(--radius-md)",
            display: "flex",
            flexDirection: "column",
            gap: "0.6rem",
          }}
        >
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            ← PREVIOUS CASE STUDY
          </span>
          <span className="t-subtitle">{prevProject.shortTitle}</span>
          <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
            {prevProject.category} · {prevProject.headlineMetric}
          </span>
        </Link>

        <Link
          href={`/work/${nextProject.slug}`}
          style={{
            padding: "2rem",
            background: "var(--color-white)",
            border: "1px solid var(--color-hairline)",
            borderRadius: "var(--radius-md)",
            display: "flex",
            flexDirection: "column",
            gap: "0.6rem",
            textAlign: "right",
          }}
        >
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            NEXT CASE STUDY →
          </span>
          <span className="t-subtitle">{nextProject.shortTitle}</span>
          <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
            {nextProject.category} · {nextProject.headlineMetric}
          </span>
        </Link>
      </nav>

      <style jsx>{`
        @media (max-width: 960px) {
          .meta-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .canvas-metrics,
          .monograph-body,
          .deliv-grid,
          .outcomes-grid,
          .pager-grid {
            grid-template-columns: 1fr !important;
          }
          .monograph-aside {
            position: static !important;
          }
          .spec-row,
          .log-row {
            grid-template-columns: 1fr !important;
            gap: 0.6rem !important;
          }
        }
      `}</style>
    </article>
  );
}
