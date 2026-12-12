"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "./Button";
import { TelemetryClock } from "./TelemetryClock";

const CHANNEL_OPTIONS = [
  "Meta & TikTok Ads",
  "Google Search & Shopping",
  "CRO & Landing Funnels",
  "Technical & Commercial SEO",
  "Klaviyo Email & SMS",
  "Server-Side Tracking (GTM / CAPI)",
  "B2B LinkedIn ABM",
  "Paid Ad Creative Studio",
];

const BUDGET_TIERS = [
  "Under $10k / mo",
  "$10k–$50k / mo",
  "$50k–$150k / mo",
  "$150k+ / mo",
];

export function ContactClient() {
  const [selectedChannels, setSelectedChannels] = useState<string[]>([
    "Meta & TikTok Ads",
    "CRO & Landing Funnels",
  ]);
  const [budget, setBudget] = useState<string>("$10k–$50k / mo");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [refId, setRefId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const toggleChannel = (item: string) => {
    setSelectedChannels((prev) =>
      prev.includes(item) ? prev.filter((c) => c !== item) : [...prev, item]
    );
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText("digitizestudios@gmail.com").catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact-page",
          name,
          email,
          website,
          channels: selectedChannels,
          budget,
          message,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; refId?: string; error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || "Could not send message. Please try again.");
        return;
      }
      setRefId(data.refId ?? "DST-SENT");
      setSubmitted(true);
    } catch {
      setErrorMsg("Network error while sending. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="shell" style={{ paddingTop: "clamp(4rem, 5vw, 6.4rem)" }}>
      {/* Editorial Contact Header */}
      <header
        style={{
          paddingBottom: "3.2rem",
          borderBottom: "1px solid var(--color-ink)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <nav aria-label="Breadcrumb" className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            <Link href="/">HOME</Link> / <span style={{ color: "var(--color-ink)" }}>CONTACT</span>
          </nav>
          <span
            className="t-eyebrow"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.8rem",
              color: "var(--color-ink)",
            }}
          >
            <span className="accent-dot" />
            ACCEPTING 2 NEW GROWTH PARTNERS · Q2 2026
          </span>
        </div>

        <h1 className="t-display" style={{ marginTop: "1.6rem" }}>
          Start a growth conversation—direct with the team running the accounts.
        </h1>
        <p className="t-body" style={{ color: "var(--color-ink-70)", maxWidth: "78rem", marginTop: "1.4rem" }}>
          No account managers, no scripted discovery decks. Share your current URL, channels, and revenue targets—our senior media buyer and attribution lead will reply within 24 hours with a written teardown.
        </p>
      </header>

      {/* Full-Width 2-Column Contact & Direct Channels Layout */}
      <div
        className="contact-split"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.35fr) minmax(32rem, 1fr)",
          gap: "4rem",
          marginTop: "4.4rem",
          alignItems: "start",
        }}
      >
        {/* Left: Interactive Multi-Channel Scoping Form */}
        <section
          aria-label="Growth inquiry form"
          style={{
            background: "var(--color-white)",
            border: "1px solid var(--color-hairline)",
            borderRadius: "var(--radius-lg)",
            padding: "clamp(2.4rem, 3.5vw, 4rem)",
          }}
        >
          {submitted ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div
                style={{
                  background: "var(--color-ink)",
                  color: "var(--color-white)",
                  borderRadius: "var(--radius-md)",
                  padding: "2.8rem",
                }}
              >
                <span className="t-eyebrow" style={{ color: "var(--color-accent)" }}>
                  EMAIL SENT · REF #{refId ?? "DST"}
                </span>
                <h2 className="t-title-l" style={{ color: "#ffffff", marginTop: "0.8rem" }}>
                  Thank you, {name || "partner"}. Your teardown is queued.
                </h2>
                <p className="t-body" style={{ color: "rgba(255,255,255,0.78)", marginTop: "1rem" }}>
                  We will audit {website || "your funnel"} and email {email} within 1 business day with concrete channel recommendations and 20-minute scoping slots.
                </p>
              </div>

              <div
                style={{
                  border: "1px solid var(--color-hairline)",
                  borderRadius: "var(--radius-md)",
                  padding: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                  SUBMITTED SCOPE SUMMARY
                </span>
                <div className="t-body-sm" style={{ color: "var(--color-ink)" }}>
                  <strong>Channels:</strong> {selectedChannels.join(" · ") || "General Growth"}
                </div>
                <div className="t-body-sm" style={{ color: "var(--color-ink)" }}>
                  <strong>Monthly Spend Tier:</strong> {budget}
                </div>
              </div>

              <div>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setWebsite("");
                    setMessage("");
                  }}
                >
                  Submit another inquiry
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "2.8rem" }}>
              {/* Step 1: Channel Selection */}
              <div>
                <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                  01 / WHICH CHANNELS DO YOU WANT TO SCALE?
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem", marginTop: "1.2rem" }}>
                  {CHANNEL_OPTIONS.map((ch) => {
                    const active = selectedChannels.includes(ch);
                    return (
                      <button
                        key={ch}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleChannel(ch)}
                        className={`ctrl-boxed${active ? " is-active" : ""}`}
                      >
                        {ch}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Monthly Ad Spend Tier */}
              <div>
                <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                  02 / CURRENT MONTHLY AD SPEND OR MARKETING BUDGET
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem", marginTop: "1.2rem" }}>
                  {BUDGET_TIERS.map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      aria-pressed={budget === tier}
                      onClick={() => setBudget(tier)}
                      className={`ctrl-boxed${budget === tier ? " is-active" : ""}`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Contact Details */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.6rem" }}>
                <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                  03 / YOUR DETAILS &amp; BOTTLENECK
                </span>

                <div className="form-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.4rem" }}>
                  <label style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                    <span className="t-tag" style={{ color: "var(--color-ink-50)" }}>FULL NAME *</span>
                    <input
                      required
                      className="field-input"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                  <label style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                    <span className="t-tag" style={{ color: "var(--color-ink-50)" }}>WORK EMAIL *</span>
                    <input
                      required
                      type="email"
                      className="field-input"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </label>
                </div>

                <label style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  <span className="t-tag" style={{ color: "var(--color-ink-50)" }}>COMPANY / WEBSITE URL *</span>
                  <input
                    required
                    className="field-input"
                    placeholder="https://yourcompany.com"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </label>

                <label style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  <span className="t-tag" style={{ color: "var(--color-ink-50)" }}>GROWTH GOAL &amp; CURRENT CHALLENGES *</span>
                  <textarea
                    required
                    className="field-textarea"
                    style={{ minHeight: "12rem" }}
                    placeholder="Tell us your current ROAS / CAC, what channels are live today, and what revenue milestone you want to hit next quarter..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>
              </div>

              {errorMsg ? (
                <div
                  role="alert"
                  className="t-body-sm"
                  style={{
                    padding: "1.4rem 1.6rem",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--color-ink)",
                    background: "var(--color-bg)",
                    color: "var(--color-ink)",
                  }}
                >
                  <strong className="t-eyebrow" style={{ display: "block", marginBottom: "0.4rem" }}>
                    DELIVERY NOTICE
                  </strong>
                  {errorMsg}
                </div>
              ) : null}

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.6rem", paddingTop: "1rem", borderTop: "1px solid var(--color-hairline)" }}>
                <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                  NDA AVAILABLE · DIRECT SENIOR REPLY
                </span>
                <Button type="submit" variant="primary" disabled={submitting} rightLabel={submitting ? "SENDING" : "24H REPLY"}>
                  {submitting ? "Sending brief..." : "Send growth brief"}
                </Button>
              </div>
            </form>
          )}
        </section>

        {/* Right: Direct Studio Channels & 24-Hour Expectations */}
        <aside style={{ display: "flex", flexDirection: "column", gap: "2.4rem" }}>
          {/* Direct Channels Ledger */}
          <div
            style={{
              background: "var(--color-white)",
              border: "1px solid var(--color-hairline)",
              borderRadius: "var(--radius-lg)",
              padding: "2.8rem",
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
            }}
          >
            <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
              DIRECT STUDIO CHANNELS
            </span>

            <dl style={{ margin: 0, display: "flex", flexDirection: "column" }}>
              <div style={{ paddingBlock: "1.4rem", borderTop: "1px solid var(--color-hairline)" }}>
                <dt className="t-tag" style={{ color: "var(--color-ink-40)" }}>NEW PARTNERSHIPS</dt>
                <dd style={{ margin: "0.4rem 0 0", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                  <a href="mailto:digitizestudios@gmail.com" className="t-subtitle link-underline">
                    digitizestudios@gmail.com
                  </a>
                  <button type="button" className="ctrl-boxed" onClick={handleCopy}>
                    {copiedEmail ? "COPIED" : "COPY"}
                  </button>
                </dd>
              </div>

              <div style={{ paddingBlock: "1.4rem", borderTop: "1px solid var(--color-hairline)" }}>
                <dt className="t-tag" style={{ color: "var(--color-ink-40)" }}>AGENCY &amp; MEDIA PARTNERSHIPS</dt>
                <dd className="t-body" style={{ margin: "0.4rem 0 0", color: "var(--color-ink)" }}>
                  digitizestudios@gmail.com
                </dd>
              </div>

              <div style={{ paddingBlock: "1.4rem", borderTop: "1px solid var(--color-hairline)" }}>
                <dt className="t-tag" style={{ color: "var(--color-ink-40)" }}>STUDIO BASE &amp; HOURS</dt>
                <dd style={{ margin: "0.6rem 0 0" }}>
                  <TelemetryClock tone="dark" />
                </dd>
              </div>
            </dl>
          </div>

          {/* What Happens in the Next 24 Hours */}
          <div
            style={{
              background: "var(--color-band-soft)",
              border: "1px solid var(--color-hairline)",
              borderRadius: "var(--radius-lg)",
              padding: "2.8rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.8rem",
            }}
          >
            <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
              WHAT HAPPENS AFTER YOU SUBMIT
            </span>
            {[
              [
                "01",
                "Funnel & Tracking Review",
                "We inspect your landing pages, Meta Ad Library creatives, SEO index health, and pixel firing before we ever jump on a call.",
              ],
              [
                "02",
                "5-Minute Written / Loom Teardown",
                "Within 24 hours you receive 3 concrete leaks costing you ROAS or conversions today—yours to keep regardless.",
              ],
              [
                "03",
                "20-Minute Scoping Call",
                "If there is a clear ROI case, we align on a fixed sprint or monthly growth retainer with zero long-term lock-ins.",
              ],
            ].map(([num, title, desc]) => (
              <div
                key={num}
                style={{
                  display: "grid",
                  gridTemplateColumns: "3.6rem 1fr",
                  gap: "1.2rem",
                  paddingTop: "1.4rem",
                  borderTop: "1px solid var(--color-hairline)",
                }}
              >
                <span className="t-subtitle" style={{ color: "var(--color-ink-40)" }}>{num}</span>
                <div>
                  <div className="t-subtitle" style={{ fontSize: "1.7rem" }}>{title}</div>
                  <p className="t-body-sm" style={{ color: "var(--color-ink-70)", margin: "0.4rem 0 0" }}>
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          .contact-split {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .form-two-col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
