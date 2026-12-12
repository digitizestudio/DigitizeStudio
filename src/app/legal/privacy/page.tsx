import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy & First-Party Data — Digitize Studio",
  description: "How Digitize Studio handles client inquiry data, first-party analytics, and privacy compliance.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="shell" style={{ paddingTop: "clamp(4rem, 5vw, 6.4rem)", maxWidth: "100%" }}>
      <header style={{ paddingBottom: "2.8rem", borderBottom: "1px solid var(--color-ink)" }}>
        <Link href="/" className="t-eyebrow link-underline" style={{ color: "var(--color-ink)" }}>
          ← BACK TO OVERVIEW
        </Link>
        <h1 className="t-display" style={{ marginTop: "1.6rem" }}>
          Privacy Policy
        </h1>
        <p className="t-eyebrow" style={{ color: "var(--color-ink-50)", marginTop: "1.2rem" }}>
          EFFECTIVE: MAY 2026 · FIRST-PARTY DATA STANDARD · GDPR &amp; CONSENT MODE V2 ALIGNED
        </p>
      </header>

      <div style={{ maxWidth: "82rem", marginTop: "4rem", display: "flex", flexDirection: "column", gap: "3.2rem" }}>
        {[
          [
            "01 / Information We Collect",
            "When you submit a growth audit brief, newsletter signup, or contact inquiry on Digitize Studio, we collect only the details you explicitly provide: your name, work email, website URL, marketing channel selection, and project notes. We never purchase third-party data broker lists or sell contact information.",
          ],
          [
            "02 / First-Party Analytics & Cookies",
            "We practice what we engineer for clients: lean first-party measurement without invasive cross-site tracking bloat. Any site telemetry respects browser privacy signals and Consent Mode v2 requirements.",
          ],
          [
            "03 / Client Ad Accounts & Access",
            "During active audits or retainers, access to Google Ads, Meta Business Manager, GA4, Server GTM, Shopify, and Klaviyo is granted strictly via least-privilege partner roles inside your own accounts and revoked immediately upon request.",
          ],
          [
            "04 / Data Retention & Deletion",
            "To request a copy or permanent deletion of any inquiry data submitted to Digitize Studio, email digitizestudios@gmail.com. Requests are processed within 5 business days.",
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
