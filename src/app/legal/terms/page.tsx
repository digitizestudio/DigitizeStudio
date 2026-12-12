import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — Digitize Studio",
  description: "Commercial terms, 100% client account ownership, sprint scopes, and 30-day rolling retainer terms.",
};

export default function TermsPage() {
  return (
    <article className="shell" style={{ paddingTop: "clamp(4rem, 5vw, 6.4rem)" }}>
      <header style={{ paddingBottom: "2.8rem", borderBottom: "1px solid var(--color-ink)" }}>
        <Link href="/" className="t-eyebrow link-underline" style={{ color: "var(--color-ink)" }}>
          ← BACK TO OVERVIEW
        </Link>
        <h1 className="t-display" style={{ marginTop: "1.6rem" }}>
          Terms of Service
        </h1>
        <p className="t-eyebrow" style={{ color: "var(--color-ink-50)", marginTop: "1.2rem" }}>
          EFFECTIVE: MAY 2026 · 100% CLIENT ACCOUNT &amp; IP OWNERSHIP
        </p>
      </header>

      <div style={{ maxWidth: "82rem", marginTop: "4rem", display: "flex", flexDirection: "column", gap: "3.2rem" }}>
        {[
          [
            "01 / 100% Account & Data Ownership",
            "Every ad account (Meta, Google, LinkedIn, TikTok), Server GTM container, GA4 property, Klaviyo account, creative file, and Looker Studio dashboard created during our partnership remains 100% owned by the client from day one.",
          ],
          [
            "02 / Fixed Sprints vs. Monthly Retainers",
            "Fixed Sprints are billed on transparent milestone completion with a written scope of deliverables. Monthly Growth Retainers operate on a 30-day rolling cancellation notice—we retain clients through net revenue performance, never 12-month lock-in contracts.",
          ],
          [
            "03 / Ad Spend Billing",
            "Media spend is billed directly by ad platforms (Meta, Google, LinkedIn) to the client's own payment method. Digitize Studio never marks up media spend or hides agency rebates.",
          ],
          [
            "04 / Performance Transparency",
            "All projections shown in our ROI calculator and case studies reflect historical client outcomes and modeling estimates; actual results depend on product-market fit, margins, seasonality, and inventory availability.",
          ],
        ].map(([heading, body]) => (
          <section key={heading} style={{ paddingBottom: "2.4rem", borderBottom: "1px solid var(--color-hairline)" }}>
            <h2 className="t-title-l">{heading}</h2>
            <p className="t-body" style={{ color: "var(--color-ink-70)", marginTop: "1rem", lineHeight: 1.7 }}>
              {body}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
