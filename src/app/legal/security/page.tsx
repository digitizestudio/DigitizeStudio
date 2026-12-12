import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Data Security & NDA Policy — Digitize Studio",
  description: "Server-side tracking security, credential hygiene, mutual NDAs, and anonymized case study policy.",
};

export default function SecurityNdaPage() {
  return (
    <article className="shell" style={{ paddingTop: "clamp(4rem, 5vw, 6.4rem)" }}>
      <header style={{ paddingBottom: "2.8rem", borderBottom: "1px solid var(--color-ink)" }}>
        <Link href="/" className="t-eyebrow link-underline" style={{ color: "var(--color-ink)" }}>
          ← BACK TO OVERVIEW
        </Link>
        <h1 className="t-display" style={{ marginTop: "1.6rem" }}>
          Data Security &amp; NDA Policy
        </h1>
        <p className="t-eyebrow" style={{ color: "var(--color-ink-50)", marginTop: "1.2rem" }}>
          MUTUAL NDA AVAILABLE PRIOR TO AUDIT · ZERO SHARED CREDENTIALS
        </p>
      </header>

      <div style={{ maxWidth: "82rem", marginTop: "4rem", display: "flex", flexDirection: "column", gap: "3.2rem" }}>
        {[
          [
            "01 / Mutual Non-Disclosure Agreements (NDA)",
            "Before accessing any historical ad account, Stripe/Shopify revenue ledger, or CRM funnel, Digitize Studio executes a standard Mutual NDA covering all financial metrics, creative assets, customer lists, and proprietary margins.",
          ],
          [
            "02 / Server-Side Tracking & PII Hashing",
            "All Server GTM and Meta CAPI / Google Enhanced Conversions deployments apply SHA-256 hashing for user identifiers in transit and enforce strict cloud container IAM policies inside client-owned GCP / Stape environments.",
          ],
          [
            "03 / Access Control & Offboarding",
            "We enforce 2FA on all partner seats, never store raw client passwords in plain text, and provide a documented offboarding checklist verifying removal of all agency permissions within 24 hours of contract end.",
          ],
          [
            "04 / Case Study Anonymization",
            "Publicly published dashboards and benchmarks are shared only with explicit written client approval or strictly anonymized to protect competitive ad-account intelligence.",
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
