"use client";

import React, { useState } from "react";
import { CURRENCIES, formatBudget } from "@/data/studio";
import { useStudio } from "@/context/StudioContext";
import { Button } from "./Button";

export function RoiCalculator() {
  const { currency, openInquiry } = useStudio();

  const [monthlySpend, setMonthlySpend] = useState(35000);
  const [currentCvr, setCurrentCvr] = useState(2.1);
  const [currentRoas, setCurrentRoas] = useState(2.6);
  const [aov, setAov] = useState(145);

  const cfg = CURRENCIES[currency];
  const fmtMoney = (usdVal: number) => {
    const converted = Math.round(usdVal * cfg.rate);
    const formatted = converted.toLocaleString("en-US");
    return cfg.suffix ? `${formatted}${cfg.symbol}` : `${cfg.symbol}${formatted}`;
  };

  // Conservative, transparent modeling grounded in historical studio lifts:
  // +24% blended CRO conversion lift + 18% tracking/account efficiency lift
  const currentMonthlyRev = monthlySpend * currentRoas;
  const projectedCvr = +(currentCvr * 1.24).toFixed(2);
  const projectedRoas = +(currentRoas * 1.28).toFixed(2);
  const projectedMonthlyRev = monthlySpend * projectedRoas;
  const monthlyLift = projectedMonthlyRev - currentMonthlyRev;
  const annualLift = monthlyLift * 12;
  const extraMonthlyOrders = Math.max(1, Math.round(monthlyLift / aov));

  return (
    <section
      id="calculator"
      className="shell"
      style={{ paddingTop: "7.2rem", paddingBottom: "7.2rem" }}
      aria-label="Interactive ROI and MER revenue lift calculator"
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
            INTERACTIVE ROI / MER MODELER
          </span>
          <h2 className="t-title-xl" style={{ marginTop: "0.6rem" }}>
            Estimate your revenue lift before spending another dollar
          </h2>
        </div>
        <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
          CONSERVATIVE MODEL · +24% CVR &amp; +28% BLENDED ROAS EFFICIENCY
        </span>
      </div>

      <div
        className="roi-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 1fr)",
          gap: "3.2rem",
          marginTop: "3.2rem",
          alignItems: "stretch",
        }}
      >
        {/* Left: Interactive Inputs */}
        <div
          style={{
            minWidth: 0,
            background: "var(--color-white)",
            border: "1px solid var(--color-hairline)",
            borderRadius: "var(--radius-lg)",
            padding: "clamp(2.4rem, 3vw, 3.6rem)",
            display: "flex",
            flexDirection: "column",
            gap: "2.8rem",
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "1rem" }}>
              <label htmlFor="calc-spend" className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                01 / MONTHLY AD SPEND
              </label>
              <span className="t-subtitle">{formatBudget(monthlySpend, currency)} / mo</span>
            </div>
            <input
              id="calc-spend"
              type="range"
              min={5000}
              max={250000}
              step={5000}
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(Number(e.target.value))}
              style={{ width: "100%", marginTop: "1.2rem", accentColor: "#000000", cursor: "pointer" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.4rem" }}>
              <span className="t-tag" style={{ color: "var(--color-ink-40)" }}>{formatBudget(5000, currency)}</span>
              <span className="t-tag" style={{ color: "var(--color-ink-40)" }}>{formatBudget(250000, currency)}</span>
            </div>
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "1rem" }}>
              <label htmlFor="calc-roas" className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                02 / CURRENT BLENDED ROAS
              </label>
              <span className="t-subtitle">{currentRoas.toFixed(1)}x</span>
            </div>
            <input
              id="calc-roas"
              type="range"
              min={1.2}
              max={5.0}
              step={0.1}
              value={currentRoas}
              onChange={(e) => setCurrentRoas(Number(e.target.value))}
              style={{ width: "100%", marginTop: "1.2rem", accentColor: "#000000", cursor: "pointer" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.4rem" }}>
              <span className="t-tag" style={{ color: "var(--color-ink-40)" }}>1.2x</span>
              <span className="t-tag" style={{ color: "var(--color-ink-40)" }}>5.0x</span>
            </div>
          </div>

          <div className="roi-two-sliders" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.4rem" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.8rem" }}>
                <label htmlFor="calc-cvr" className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                  03 / SITE CVR
                </label>
                <span className="t-subtitle">{currentCvr.toFixed(1)}%</span>
              </div>
              <input
                id="calc-cvr"
                type="range"
                min={0.8}
                max={6.0}
                step={0.1}
                value={currentCvr}
                onChange={(e) => setCurrentCvr(Number(e.target.value))}
                style={{ width: "100%", marginTop: "1.2rem", accentColor: "#000000", cursor: "pointer" }}
              />
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.8rem" }}>
                <label htmlFor="calc-aov" className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                  04 / AVG ORDER / DEAL
                </label>
                <span className="t-subtitle">{fmtMoney(aov)}</span>
              </div>
              <input
                id="calc-aov"
                type="range"
                min={40}
                max={1500}
                step={15}
                value={aov}
                onChange={(e) => setAov(Number(e.target.value))}
                style={{ width: "100%", marginTop: "1.2rem", accentColor: "#000000", cursor: "pointer" }}
              />
            </div>
          </div>

          <p className="t-tag" style={{ color: "var(--color-ink-40)", margin: 0, paddingTop: "1.2rem", borderTop: "1px solid var(--color-hairline)" }}>
            NOTE: PROJECTIONS MODEL CONSERVATIVE TRACKING RECOVERY, ACCOUNT CONSOLIDATION &amp; CRO UPLIFT BASED ON HISTORICAL STUDIO AVERAGES.
          </p>
        </div>

        {/* Right: High-Contrast Live Output Card */}
        <div
          style={{
            minWidth: 0,
            background: "var(--color-ink)",
            color: "var(--color-white)",
            borderRadius: "var(--radius-lg)",
            padding: "clamp(2.4rem, 3vw, 3.6rem)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "2.4rem",
          }}
        >
          <div>
            <span className="t-eyebrow" style={{ color: "var(--color-accent)" }}>
              PROJECTED INCREMENTAL MONTHLY REVENUE
            </span>
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(3.8rem, 4.2vw, 6rem)",
                fontWeight: 700,
                letterSpacing: "-0.035em",
                lineHeight: 1.02,
                color: "#FFFFFF",
                marginTop: "1rem",
              }}
            >
              +{fmtMoney(monthlyLift)}
              <span className="t-eyebrow" style={{ color: "rgba(255,255,255,0.55)", marginLeft: "0.8rem" }}>
                / MONTH
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1.6rem",
                marginTop: "2.8rem",
                paddingTop: "2rem",
                borderTop: "1px solid rgba(255,255,255,0.16)",
              }}
            >
              <div>
                <div className="t-tag" style={{ color: "rgba(255,255,255,0.5)" }}>CURRENT MONTHLY REV</div>
                <div className="t-subtitle" style={{ color: "rgba(255,255,255,0.75)", marginTop: "0.4rem" }}>
                  {fmtMoney(currentMonthlyRev)}
                </div>
              </div>
              <div>
                <div className="t-tag" style={{ color: "rgba(255,255,255,0.5)" }}>PROJECTED MONTHLY REV</div>
                <div className="t-subtitle" style={{ color: "#FFFFFF", marginTop: "0.4rem" }}>
                  {fmtMoney(projectedMonthlyRev)}
                </div>
              </div>
              <div>
                <div className="t-tag" style={{ color: "rgba(255,255,255,0.5)" }}>TARGET ROAS / CVR</div>
                <div className="t-subtitle" style={{ color: "var(--color-accent)", marginTop: "0.4rem" }}>
                  {projectedRoas}x · {projectedCvr}%
                </div>
              </div>
              <div>
                <div className="t-tag" style={{ color: "rgba(255,255,255,0.5)" }}>12-MONTH UPSIDE</div>
                <div className="t-subtitle" style={{ color: "#FFFFFF", marginTop: "0.4rem" }}>
                  +{fmtMoney(annualLift)}
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            <div className="t-eyebrow" style={{ color: "rgba(255,255,255,0.65)" }}>
              ≈ +{extraMonthlyOrders.toLocaleString()} EXTRA ORDERS / DEALS PER MONTH AT SAME AD SPEND
            </div>
            <Button
              variant="inverted"
              block
              rightLabel="FREE AUDIT"
              onClick={() =>
                openInquiry({
                  subject: `ROI Modeler Audit (${formatBudget(monthlySpend, currency)}/mo @ ${currentRoas}x ROAS)`,
                  budgetHint: `Est. +${fmtMoney(monthlyLift)}/mo lift`,
                })
              }
            >
              Validate these numbers on my account
            </Button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          .roi-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .roi-two-sliders {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
