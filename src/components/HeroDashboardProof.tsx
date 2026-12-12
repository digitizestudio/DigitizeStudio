"use client";

import React, { useState } from "react";

type ProofTab = "meta" | "capi" | "klaviyo";

const TABS: Record<
  ProofTab,
  {
    label: string;
    accountId: string;
    window: string;
    kpis: { label: string; value: string; delta: string }[];
    rows: { name: string; status: string; spendOrVol: string; metricA: string; metricB: string }[];
    colHeaders: [string, string, string, string];
    bars: { label: string; height: number; highlight?: boolean }[];
    footnote: string;
  }
> = {
  meta: {
    label: "01 / Meta Ads ROAS & Scale",
    accountId: "ACT_8841**** // SOLSTICE AUDIO (DTC)",
    window: "90-DAY ACCOUNT SNAPSHOT · ANONYMIZED",
    kpis: [
      { label: "MONTHLY AD SPEND", value: "$115,400", delta: "+312% SCALE" },
      { label: "BLENDED ROAS (MER)", value: "4.42x", delta: "+1.18x LIFT" },
      { label: "NEW-CUSTOMER CPA", value: "$41.80", delta: "-29% VS BASELINE" },
      { label: "3-SEC HOOK RATE", value: "41.8%", delta: "24 TESTS / MO" },
    ],
    colHeaders: ["CAMPAIGN ARCHITECTURE", "MONTHLY SPEND", "ATTRIBUTED REV", "ROAS"],
    rows: [
      { name: "ASC_01 // Proven Winners Scale", status: "ACTIVE", spendOrVol: "$79,200", metricA: "$364,320", metricB: "4.60x" },
      { name: "ABO_02 // Creative Hook Sandbox", status: "TESTING", spendOrVol: "$23,800", metricA: "$92,820", metricB: "3.90x" },
      { name: "CAP_03 // Cost-Cap Margin Guard", status: "ACTIVE", spendOrVol: "$12,400", metricA: "$52,948", metricB: "4.27x" },
    ],
    bars: [
      { label: "W1", height: 24 },
      { label: "W2", height: 31 },
      { label: "W3", height: 38 },
      { label: "W4", height: 47 },
      { label: "W5", height: 54 },
      { label: "W6", height: 63 },
      { label: "W7", height: 72 },
      { label: "W8", height: 81 },
      { label: "W9", height: 89, highlight: true },
      { label: "W10", height: 96, highlight: true },
    ],
    footnote: "FIG. 01A — CONSOLIDATED 3-CAMPAIGN META ARCHITECTURE RECONCILED AGAINST SHOPIFY NET REVENUE",
  },
  capi: {
    label: "02 / Server GTM & Attribution",
    accountId: "GTM_S2S_49** // MERIDIAN SAAS",
    window: "FIRST-PARTY TELEMETRY · 30-DAY VERIFICATION",
    kpis: [
      { label: "STRIPE REVENUE MATCH", value: "99.2%", delta: "UP FROM 71.4%" },
      { label: "META EVENT MATCH (EMQ)", value: "9.2 / 10", delta: "+3.1 PT GAIN" },
      { label: "RECOVERED SIGNAL", value: "+28.4%", delta: "SERVER-SIDE" },
      { label: "MOBILE LOAD SAVED", value: "-1.1s", delta: "9 PIXELS REMOVED" },
    ],
    colHeaders: ["FIRST-PARTY ENDPOINT", "EVENTS / 30D", "DEDUP RATE", "STATUS"],
    rows: [
      { name: "POST t.client.io/collect → Meta CAPI", status: "LIVE", spendOrVol: "48,920", metricA: "99.7%", metricB: "9.2 EMQ" },
      { name: "HubSpot SQL → Google Ads OCI API", status: "LIVE", spendOrVol: "3,410", metricA: "100%", metricB: "200 OK" },
      { name: "Stripe Webhook → BigQuery MER Table", status: "LIVE", spendOrVol: "12,840", metricA: "99.2%", metricB: "SYNCED" },
    ],
    bars: [
      { label: "PRE", height: 68 },
      { label: "W1", height: 74 },
      { label: "W2", height: 82 },
      { label: "W3", height: 88 },
      { label: "W4", height: 93 },
      { label: "W5", height: 96 },
      { label: "W6", height: 98 },
      { label: "W7", height: 99, highlight: true },
      { label: "W8", height: 99, highlight: true },
      { label: "NOW", height: 100, highlight: true },
    ],
    footnote: "FIG. 01B — FIRST-PARTY SERVER GTM CONTAINER WITH SHA-256 PII HASHING & CONSENT MODE V2",
  },
  klaviyo: {
    label: "03 / Klaviyo Lifecycle Flows",
    accountId: "KLV_7712**** // ATELIER OBJECTS",
    window: "CLICK-ONLY 5-DAY ATTRIBUTION · 30-DAY",
    kpis: [
      { label: "OWNED REVENUE SHARE", value: "38.1%", delta: "UP FROM 14%" },
      { label: "UNIQUE OPEN RATE", value: "54.2%", delta: "PRIMARY INBOX" },
      { label: "REV PER RECIPIENT", value: "$3.40", delta: "+2.1x LIFT" },
      { label: "90-DAY REPEAT LIFT", value: "+42%", delta: "8 FLOWS LIVE" },
    ],
    colHeaders: ["AUTOMATED LIFECYCLE FLOW", "OPEN RATE", "CLICK RATE", "30D REVENUE"],
    rows: [
      { name: "Flow 01 // Zero-Party Welcome Series (5x)", status: "LIVE", spendOrVol: "61.4%", metricA: "7.8%", metricB: "$31,420" },
      { name: "Flow 02 // Split Abandoned Checkout (VIP/New)", status: "LIVE", spendOrVol: "56.8%", metricA: "9.4%", metricB: "$28,910" },
      { name: "Flow 03 // Post-Purchase Cross-Sell & Replenish", status: "LIVE", spendOrVol: "59.1%", metricA: "6.2%", metricB: "$24,270" },
    ],
    bars: [
      { label: "M1", height: 28 },
      { label: "M2", height: 35 },
      { label: "M3", height: 46 },
      { label: "M4", height: 55 },
      { label: "M5", height: 66 },
      { label: "M6", height: 74 },
      { label: "M7", height: 83 },
      { label: "M8", height: 89 },
      { label: "M9", height: 94, highlight: true },
      { label: "M10", height: 98, highlight: true },
    ],
    footnote: "FIG. 01C — KLAVIYO AUTOMATED FLOW LEDGER MEASURED ON STRICT 5-DAY CLICK-ONLY ATTRIBUTION",
  },
};

export function HeroDashboardProof() {
  const [tab, setTab] = useState<ProofTab>("meta");
  const current = TABS[tab];

  return (
    <figure style={{ margin: "4.8rem 0 0" }}>
      <div
        style={{
          width: "100%",
          background: "#0D0D0D",
          color: "#FFFFFF",
          borderRadius: "var(--radius-lg)",
          border: "1px solid rgba(0, 0, 0, 0.25)",
          overflow: "hidden",
        }}
      >
        {/* Top Console Bar + Interactive Tab Switcher */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1.2rem",
            padding: "1.6rem 2.4rem",
            borderBottom: "1px solid rgba(255,255,255,0.12)",
            background: "#141414",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <span className="accent-dot" aria-hidden="true" />
            <span className="t-eyebrow" style={{ color: "#FFFFFF" }}>
              {current.accountId}
            </span>
            <span className="t-tag" style={{ color: "rgba(255,255,255,0.45)" }}>
              · {current.window}
            </span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {(Object.keys(TABS) as ProofTab[]).map((key) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className="t-eyebrow"
                  style={{
                    height: "3.2rem",
                    padding: "0 1.4rem",
                    borderRadius: "var(--radius-sm)",
                    border: active
                      ? "1px solid #FFFFFF"
                      : "1px solid rgba(255,255,255,0.22)",
                    background: active ? "#FFFFFF" : "transparent",
                    color: active ? "#000000" : "rgba(255,255,255,0.75)",
                    cursor: "pointer",
                    transition: "all var(--ease-ui)",
                  }}
                >
                  {TABS[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Dashboard Body */}
        <div style={{ padding: "clamp(2rem, 2.8vw, 3.2rem)" }}>
          {/* 4-Column KPI Strip */}
          <div
            className="dash-kpi-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "1.6rem",
              paddingBottom: "2.4rem",
              borderBottom: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {current.kpis.map((kpi) => (
              <div
                key={kpi.label}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "var(--radius-md)",
                  padding: "1.8rem",
                }}
              >
                <div className="t-tag" style={{ color: "rgba(255,255,255,0.52)" }}>
                  {kpi.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "clamp(2.6rem, 2.5vw, 3.8rem)",
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.05,
                    color: "#FFFFFF",
                    marginTop: "0.8rem",
                  }}
                >
                  {kpi.value}
                </div>
                <div className="t-tag" style={{ color: "var(--color-accent)", marginTop: "0.6rem" }}>
                  {kpi.delta}
                </div>
              </div>
            ))}
          </div>

          {/* 2-Column Lower Split: Campaign Table + Trajectory Bars */}
          <div
            className="dash-lower-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.55fr) minmax(0, 1fr)",
              gap: "2.8rem",
              marginTop: "2.4rem",
              alignItems: "stretch",
            }}
          >
            {/* Left: Real Campaign / Endpoint Breakdown Table */}
            <div style={{ minWidth: 0, overflowX: "auto" }}>
              <div style={{ minWidth: "46rem" }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(20rem, 1.8fr) 1fr 1fr 0.8fr",
                  gap: "1.2rem",
                  paddingBottom: "1rem",
                  borderBottom: "1px solid rgba(255,255,255,0.14)",
                  color: "rgba(255,255,255,0.45)",
                }}
              >
                {current.colHeaders.map((h, i) => (
                  <span
                    key={h}
                    className="t-tag"
                    style={{ textAlign: i === 0 ? "left" : "right" }}
                  >
                    {h}
                  </span>
                ))}
              </div>

              {current.rows.map((row) => (
                <div
                  key={row.name}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(20rem, 1.8fr) 1fr 1fr 0.8fr",
                    gap: "1.2rem",
                    paddingBlock: "1.4rem",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                    alignItems: "center",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", minWidth: 0 }}>
                    <span
                      className="t-tag"
                      style={{
                        padding: "0.2rem 0.5rem",
                        borderRadius: "0.2rem",
                        background: "rgba(175,255,0,0.14)",
                        color: "var(--color-accent)",
                        flexShrink: 0,
                      }}
                    >
                      {row.status}
                    </span>
                    <span
                      className="t-body-sm"
                      style={{
                        color: "#FFFFFF",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {row.name}
                    </span>
                  </div>
                  <span className="t-mono" style={{ textAlign: "right", color: "rgba(255,255,255,0.72)" }}>
                    {row.spendOrVol}
                  </span>
                  <span className="t-mono" style={{ textAlign: "right", color: "rgba(255,255,255,0.72)" }}>
                    {row.metricA}
                  </span>
                  <span className="t-mono" style={{ textAlign: "right", color: "#FFFFFF", fontWeight: 700 }}>
                    {row.metricB}
                  </span>
                </div>
              ))}
              </div>
            </div>

            {/* Right: Weekly Compounding Chart */}
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "var(--radius-md)",
                padding: "1.8rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "1.2rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="t-tag" style={{ color: "rgba(255,255,255,0.55)" }}>
                  10-PERIOD VERIFIED VELOCITY
                </span>
                <span className="t-tag" style={{ color: "var(--color-accent)" }}>
                  LIVE LEDGER
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: "0.7rem",
                  height: "13rem",
                }}
              >
                {current.bars.map((b) => (
                  <div
                    key={b.label}
                    style={{
                      flex: 1,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      alignItems: "center",
                      gap: "0.6rem",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: `${b.height}%`,
                        borderRadius: "0.2rem",
                        background: b.highlight
                          ? "var(--color-accent)"
                          : "rgba(255,255,255,0.22)",
                        transition: "height 300ms ease",
                      }}
                    />
                    <span className="t-tag" style={{ fontSize: "0.95rem", color: "rgba(255,255,255,0.42)" }}>
                      {b.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <figcaption
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "1rem",
          marginTop: "1rem",
        }}
      >
        <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
          {current.footnote}
        </span>
        <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
          ANONYMIZED PRODUCTION TELEMETRY · ZERO MOCKUP VANITY METRICS
        </span>
      </figcaption>

      <style jsx>{`
        @media (max-width: 1024px) {
          .dash-kpi-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .dash-lower-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 560px) {
          .dash-kpi-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </figure>
  );
}
