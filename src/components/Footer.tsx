"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CURRENCIES, type CurrencyCode } from "@/data/studio";
import { useStudio } from "@/context/StudioContext";
import { Button } from "./Button";
import { TelemetryClock } from "./TelemetryClock";

export function Footer() {
  const { currency, setCurrency, openInquiry } = useStudio();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("hello@digitizestudio.co").catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer style={{ marginTop: "8rem" }}>
      {/* Full-Width High-Contrast Architectural Closing Band */}
      <section className="shell" aria-label="Book a growth audit">
        <div
          style={{
            background: "var(--color-ink)",
            color: "var(--color-white)",
            borderRadius: "var(--radius-lg)",
            padding: "clamp(3.2rem, 4.5vw, 6.4rem)",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.5fr) minmax(0, 1fr)",
            gap: "3.6rem",
            alignItems: "end",
          }}
          className="closing-band"
        >
          <div>
            <span
              className="t-eyebrow"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.8rem",
                color: "rgba(255,255,255,0.65)",
              }}
            >
              <span className="accent-dot" />
              ACCEPTING 2 NEW GROWTH PARTNERS FOR Q2 2026
            </span>
            <h2
              className="t-title-xl"
              style={{ color: "#ffffff", marginTop: "1.4rem", maxWidth: "74rem" }}
            >
              Ready to cut wasted ad spend and build predictable acquisition?
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.4rem",
              alignItems: "flex-start",
            }}
          >
            <p className="t-body" style={{ color: "rgba(255,255,255,0.72)", margin: 0 }}>
              Book a 20-minute teardown of your ad accounts, landing funnel, and attribution pipeline—transparent numbers, zero pitch deck.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", width: "100%" }}>
              <Button
                variant="inverted"
                rightLabel="FREE AUDIT"
                onClick={() => openInquiry({ subject: "20-Min Ad & Funnel Audit" })}
              >
                Book growth audit
              </Button>
              <Button variant="ghost-dark" onClick={handleCopyEmail}>
                {copied ? "Copied hello@digitizestudio.co" : "Copy studio email"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Marketing Ledger Footer */}
      <div
        className="shell"
        style={{
          paddingTop: "4.8rem",
          paddingBottom: "4rem",
        }}
      >
        <div
          className="footer-ledger"
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr",
            gap: "3.2rem",
            paddingBottom: "4rem",
            borderBottom: "1px solid var(--color-hairline)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            <span className="t-subtitle" style={{ color: "var(--color-ink)" }}>
              Digitize Studio
            </span>
            <p className="t-body-sm" style={{ color: "var(--color-ink-50)", maxWidth: "36rem", margin: 0, lineHeight: 1.55 }}>
              Performance digital marketing studio. Meta &amp; Google Ads scaling, CRO funnels, commercial SEO, Klaviyo retention, and first-party attribution.
            </p>
            <TelemetryClock tone="dark" />
          </div>

          <div>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
              PLATFORM
            </span>
            <ul style={{ listStyle: "none", padding: 0, margin: "1.2rem 0 0", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              <li><Link href="/" className="t-body-sm">Overview</Link></li>
              <li><Link href="/work" className="t-body-sm">Case Studies (08)</Link></li>
              <li><Link href="/#leadership" className="t-body-sm">Senior Team</Link></li>
              <li><Link href="/blog" className="t-body-sm">Growth Journal / Blog</Link></li>
              <li><Link href="/contact" className="t-body-sm">Contact &amp; Audit</Link></li>
            </ul>
          </div>

          <div>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
              CHANNELS &amp; TRUST
            </span>
            <ul style={{ listStyle: "none", padding: 0, margin: "1.2rem 0 0", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              <li><Link href="/work?group=acquisition" className="t-body-sm">Meta, Google &amp; LinkedIn Ads</Link></li>
              <li><Link href="/work/forma-cro-funnel-pm3" className="t-body-sm">CRO &amp; Landing Funnels</Link></li>
              <li><Link href="/work/veridian-seo-engine-og1" className="t-body-sm">Technical &amp; Commercial SEO</Link></li>
              <li><Link href="/work/atelier-klaviyo-retention-og2" className="t-body-sm">Klaviyo Email &amp; SMS</Link></li>
            </ul>
          </div>

          {/* Clean 4-Button Boxed Currency Switcher (Replaces broken/raw select rendering) */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.6rem" }}>
            <div>
              <span className="t-eyebrow" style={{ color: "var(--color-ink-40)", display: "block" }}>
                DISPLAY RATES IN
              </span>
              <div
                role="group"
                aria-label="Select display currency"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.6rem",
                  marginTop: "1rem",
                }}
              >
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => {
                  const active = currency === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCurrency(code)}
                      className={`ctrl-boxed${active ? " is-active" : ""}`}
                    >
                      {code} {CURRENCIES[code].symbol}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1.4rem" }}>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="t-eyebrow link-underline">
                LinkedIn
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer" className="t-eyebrow link-underline">
                X
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="t-eyebrow link-underline">
                YouTube
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Trust Policy Bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1.6rem",
            paddingTop: "2.2rem",
          }}
        >
          <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
            © 2026 DIGITIZE STUDIO · 100% CLIENT DATA &amp; ACCOUNT OWNERSHIP
          </span>
          <nav aria-label="Legal and trust policies" style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
            <Link href="/legal/privacy" className="t-eyebrow link-underline" style={{ color: "var(--color-ink-50)" }}>
              Privacy Policy
            </Link>
            <Link href="/legal/terms" className="t-eyebrow link-underline" style={{ color: "var(--color-ink-50)" }}>
              Terms of Service
            </Link>
            <Link href="/legal/security" className="t-eyebrow link-underline" style={{ color: "var(--color-ink-50)" }}>
              Data Security &amp; NDA
            </Link>
          </nav>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          .closing-band {
            grid-template-columns: 1fr !important;
          }
          .footer-ledger {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 560px) {
          .footer-ledger {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
