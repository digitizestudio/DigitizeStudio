"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  PROJECTS,
  formatBudget,
  type ServiceGroup,
} from "@/data/studio";
import { useStudio } from "@/context/StudioContext";
import { Button } from "./Button";

type ViewMode = "grid" | "list";
type SortOption = "featured" | "timeline" | "budget-asc";

export function WorkDirectoryClient() {
  const searchParams = useSearchParams();
  const { currency, openInquiry } = useStudio();
  const initialGroup = searchParams.get("group");

  const [group, setGroup] = useState<"all" | ServiceGroup>(
    initialGroup === "acquisition" || initialGroup === "retention"
      ? initialGroup
      : "all"
  );
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const items = useMemo(() => {
    let list =
      group === "all"
        ? [...PROJECTS]
        : PROJECTS.filter((p) => p.group === group);

    if (sortBy === "timeline") {
      list.sort((a, b) => a.timelineWeeks - b.timelineWeeks);
    } else if (sortBy === "budget-asc") {
      list.sort((a, b) => a.startingUsd - b.startingUsd);
    }
    return list;
  }, [group, sortBy]);

  return (
    <div className="shell" style={{ paddingTop: "clamp(4rem, 5vw, 6.4rem)" }}>
      <header
        style={{
          paddingBottom: "3.2rem",
          borderBottom: "1px solid var(--color-ink)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <nav aria-label="Breadcrumb" className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            <Link href="/">HOME</Link> / <span style={{ color: "var(--color-ink)" }}>CASE STUDIES</span>
          </nav>
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            SHOWING {String(items.length).padStart(2, "0")} OF {String(PROJECTS.length).padStart(2, "0")} CAMPAIGNS
          </span>
        </div>

        <h1 className="t-display" style={{ marginTop: "1.6rem" }}>
          Growth Case Studies
        </h1>
        <p className="t-body" style={{ color: "var(--color-ink-70)", maxWidth: "68rem", marginTop: "1.2rem" }}>
          Verified client results across Meta &amp; Google Ads scaling, CRO funnels, B2B LinkedIn demand, technical SEO, Klaviyo lifecycle retention, and server-side attribution.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1.6rem",
            marginTop: "2.8rem",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {(
              [
                ["all", `All Campaigns (${PROJECTS.length})`],
                ["acquisition", "Paid Media & CRO (04)"],
                ["retention", "SEO, Retention & Data (04)"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                className={`ctrl-boxed${group === val ? " is-active" : ""}`}
                onClick={() => setGroup(val)}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <select
              aria-label="Sort case studies"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="t-eyebrow"
              style={{
                height: "3.2rem",
                padding: "0 1rem",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--color-border)",
                background: "var(--color-white)",
                color: "var(--color-ink)",
                cursor: "pointer",
              }}
            >
              <option value="featured">SORT: FEATURED</option>
              <option value="timeline">SORT: FASTEST SPRINT</option>
              <option value="budget-asc">SORT: RETAINER LOW → HIGH</option>
            </select>

            <div style={{ display: "inline-flex", gap: "0.4rem" }}>
              <button
                type="button"
                className={`ctrl-boxed${viewMode === "grid" ? " is-active" : ""}`}
                onClick={() => setViewMode("grid")}
              >
                Grid
              </button>
              <button
                type="button"
                className={`ctrl-boxed${viewMode === "list" ? " is-active" : ""}`}
                onClick={() => setViewMode("list")}
              >
                Ledger
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Width Responsive Grid (3-col on ultrawide >=1680px, 2-col desktop, 1-col mobile) OR Ledger */}
      <section style={{ paddingTop: "3.6rem" }}>
        {viewMode === "grid" ? (
          <div
            className="archive-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "2.4rem",
            }}
          >
            {items.map((project, idx) => (
              <article
                key={project.slug}
                style={{
                  background: "var(--color-white)",
                  border: "1px solid var(--color-hairline)",
                  borderRadius: "var(--radius-lg)",
                  padding: "2.4rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "2rem",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingBottom: "1.4rem",
                      borderBottom: "1px solid var(--color-hairline)",
                    }}
                  >
                    <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                      {String(idx + 1).padStart(2, "0")} / {project.refCode} · {project.sector}
                    </span>
                    <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                      {project.categoryTag}
                    </span>
                  </div>

                  <Link
                    href={`/work/${project.slug}`}
                    style={{
                      display: "block",
                      marginTop: "1.8rem",
                      background: "var(--color-bg)",
                      border: "1px solid var(--color-hairline)",
                      borderRadius: "var(--radius-md)",
                      padding: "2rem",
                    }}
                  >
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 1.2fr",
                        gap: "1.6rem",
                        alignItems: "end",
                      }}
                      className="card-kpi-strip"
                    >
                      <div>
                        <div style={{ fontSize: "3.4rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--color-ink)", lineHeight: 1 }}>
                          {project.visual.primaryMetric}
                        </div>
                        <div className="t-tag" style={{ color: "var(--color-ink-50)", marginTop: "0.4rem" }}>
                          {project.visual.primaryMetricLabel}
                        </div>
                      </div>
                      <div style={{ borderLeft: "1px solid var(--color-hairline)", paddingLeft: "1.4rem" }}>
                        <div style={{ fontSize: "3.4rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--color-ink)", lineHeight: 1 }}>
                          {project.visual.secondaryMetric}
                        </div>
                        <div className="t-tag" style={{ color: "var(--color-ink-50)", marginTop: "0.4rem" }}>
                          {project.visual.secondaryMetricLabel}
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-end",
                          gap: "0.4rem",
                          height: "5.2rem",
                        }}
                        aria-hidden="true"
                      >
                        {project.visual.chartBars.map((bar, bi) => (
                          <div
                            key={bi}
                            style={{
                              flex: 1,
                              height: `${bar}%`,
                              background:
                                bi >= project.visual.chartBars.length - 2
                                  ? "var(--color-ink)"
                                  : "rgba(0,0,0,0.14)",
                              borderRadius: "0.2rem",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </Link>

                  <h2 className="t-title-l" style={{ marginTop: "2rem", fontSize: "2.5rem" }}>
                    <Link href={`/work/${project.slug}`}>{project.title}</Link>
                  </h2>
                  <p className="t-body-sm" style={{ color: "var(--color-ink-70)", marginTop: "0.8rem", lineHeight: 1.55 }}>
                    {project.summary}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      gap: "1rem",
                      paddingBlock: "1.2rem",
                      borderTop: "1px solid var(--color-hairline)",
                      marginBottom: "1.2rem",
                    }}
                  >
                    <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                      {project.channelTag}
                    </span>
                    <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                      {project.timelineWeeks} WKS · FROM {formatBudget(project.startingUsd, currency)}
                    </span>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "0.8rem" }}>
                    <Button href={`/work/${project.slug}`} variant="primary" block rightLabel="CASE STUDY">
                      Inspect {project.modelCode}
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() =>
                        openInquiry({
                          subject: `Similar to ${project.shortTitle}`,
                          budgetHint: formatBudget(project.startingUsd, currency),
                        })
                      }
                    >
                      Audit mine
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div style={{ borderTop: "1px solid var(--color-hairline)" }}>
            <div
              className="index-row"
              style={{ paddingBlock: "1.2rem", pointerEvents: "none", color: "var(--color-ink-40)" }}
            >
              <span className="t-tag">REF</span>
              <span className="t-tag">CAMPAIGN &amp; CLIENT</span>
              <span className="t-tag index-row__hide-sm">CHANNELS &amp; WINDOW</span>
              <span className="t-tag">VERIFIED LIFT</span>
              <span className="t-tag index-row__hide-sm" />
            </div>
            {items.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="index-row"
              >
                <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                  {project.modelCode}
                </span>
                <div>
                  <div className="t-subtitle" style={{ fontSize: "1.85rem" }}>
                    {project.title}
                  </div>
                  <div className="t-eyebrow" style={{ color: "var(--color-ink-50)", marginTop: "0.2rem" }}>
                    {project.client} · {project.sector}
                  </div>
                </div>
                <span className="t-eyebrow index-row__hide-sm" style={{ color: "var(--color-ink-70)" }}>
                  {project.channelTag} · {project.timelineWeeks} WKS
                </span>
                <div style={{ textAlign: "right" }}>
                  <div className="t-mono" style={{ fontWeight: 700, color: "var(--color-ink)" }}>
                    {project.headlineMetric}
                  </div>
                  <div className="t-tag" style={{ color: "var(--color-ink-50)" }}>
                    {formatBudget(project.startingUsd, currency)}
                  </div>
                </div>
                <span className="t-mono index-row__hide-sm" style={{ color: "var(--color-ink)" }}>
                  →
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <style jsx>{`
        @media (min-width: 1720px) {
          .archive-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 960px) {
          .archive-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 540px) {
          .card-kpi-strip {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
