"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStudio } from "@/context/StudioContext";
import { Button } from "./Button";

const NAV_LINKS = [
  { href: "/work", label: "Case Studies" },
  { href: "/#services", label: "Services" },
  { href: "/#leadership", label: "Team" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const AUDIT_SPEND_OPTIONS = [
  "Under $10k/mo",
  "$10k–$50k/mo",
  "$50k–$150k/mo",
  "$150k+/mo",
];

const AUDIT_BOTTLENECKS = [
  "High CPA / Ad Fatigue",
  "Broken Tracking / CAPI",
  "Low Landing Conversion",
  "Scaling Past $50k/mo",
  "Organic SEO / Email Retention",
];

const BOOKING_DAYS = [
  "Mon, Next Week",
  "Tue, Next Week",
  "Wed, Next Week",
  "Thu, Next Week",
];

const BOOKING_SLOTS = [
  "10:00 BST (04:00 UTC)",
  "14:00 BST (08:00 UTC)",
  "17:30 BST (11:30 UTC)",
  "20:00 BST (14:00 UTC)",
];

export function Header() {
  const pathname = usePathname();
  const { inquiryOpen, openInquiry, closeInquiry, inquiryContext } = useStudio();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [sendingAudit, setSendingAudit] = useState(false);
  const [auditError, setAuditError] = useState<string | null>(null);
  const [auditRef, setAuditRef] = useState<string | null>(null);
  const [form, setForm] = useState({
    website: "",
    spend: "$10k–$50k/mo",
    bottleneck: "High CPA / Ad Fatigue",
    name: "",
    email: "",
    message: "",
    day: BOOKING_DAYS[1],
    slot: BOOKING_SLOTS[1],
  });

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (inquiryOpen) {
      setStep(1);
      setAuditError(null);
      setAuditRef(null);
    }
  }, [inquiryOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        closeInquiry();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeInquiry]);

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendingAudit(true);
    setAuditError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "growth-audit",
          name: form.name,
          email: form.email,
          website: form.website,
          budget: form.spend,
          bottleneck: form.bottleneck,
          message: form.message,
          bookingDay: form.day,
          bookingSlot: form.slot,
          referenceSubject: inquiryContext.subject,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; refId?: string; error?: string };
      if (!res.ok) {
        setAuditError(data.error || "Could not send booking email. Please check .env.local.");
        return;
      }
      setAuditRef(data.refId ?? "DST-AUDIT");
      setStep(4);
    } catch {
      setAuditError("Network error while sending booking. Please try again.");
    } finally {
      setSendingAudit(false);
    }
  };

  return (
    <>
      <header className="ledger-header">
        <div className="shell ledger-header__inner">
          {/* Left: Wordmark + Live Partner Slot Readout */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.6rem" }}>
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.8rem",
                color: "var(--color-ink)",
              }}
            >
              <span
                style={{
                  width: "1.5rem",
                  height: "1.5rem",
                  borderRadius: "0.3rem",
                  border: "1.5px solid var(--color-ink)",
                  display: "grid",
                  placeItems: "center",
                }}
                aria-hidden="true"
              >
                <span
                  style={{
                    width: "0.5rem",
                    height: "0.5rem",
                    borderRadius: "50%",
                    background: "var(--color-ink)",
                  }}
                />
              </span>
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "1.7rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                }}
              >
                Digitize Studio
              </span>
            </Link>

            <span
              className="hidden xl:inline-flex t-eyebrow"
              style={{
                alignItems: "center",
                gap: "0.6rem",
                color: "var(--color-ink-50)",
                paddingLeft: "1.4rem",
                borderLeft: "1px solid var(--color-hairline)",
              }}
            >
              <span className="accent-dot" aria-hidden="true" />
              Q2 · 2 GROWTH SLOTS OPEN
            </span>
          </div>

          {/* Center: Clean Minimal Navigation */}
          <nav className="ledger-nav" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/work"
                  ? pathname.startsWith("/work")
                  : item.href === "/blog"
                    ? pathname.startsWith("/blog")
                    : pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`ledger-nav__link${active ? " is-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Single Primary Action + Mobile Trigger */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: "1rem",
            }}
          >
            <div className="ledger-desktop-cta">
              <Button
                variant="primary"
                onClick={() => openInquiry({ subject: "Free Channel & Funnel Audit" })}
              >
                Book growth audit
              </Button>
            </div>
            <button
              type="button"
              className="ctrl-boxed ledger-mobile-only"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* Mobile Inline Dropdown */}
        {mobileMenuOpen ? (
          <div
            className="shell"
            style={{
              paddingBlock: "1.6rem 2rem",
              borderTop: "1px solid var(--color-hairline)",
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
              background: "var(--color-bg)",
            }}
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="t-mono"
                style={{
                  textTransform: "uppercase",
                  color: "var(--color-ink)",
                  paddingBlock: "0.6rem",
                  borderBottom: "1px solid var(--color-hairline)",
                }}
              >
                {item.label}
              </Link>
            ))}
            <div style={{ paddingTop: "0.6rem" }}>
              <Button
                variant="primary"
                block
                onClick={() => {
                  setMobileMenuOpen(false);
                  openInquiry({ subject: "Free Channel & Funnel Audit" });
                }}
              >
                Book growth audit
              </Button>
            </div>
          </div>
        ) : null}
      </header>

      {/* Smart 3-Step Multi-Step Audit Funnel + Direct Call Scheduler */}
      {inquiryOpen ? (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "var(--color-scrim)",
            display: "flex",
            justifyContent: "flex-end",
          }}
          onClick={closeInquiry}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Multi-step growth audit booking"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(52rem, 100vw)",
              height: "100dvh",
              background: "var(--color-bg)",
              borderLeft: "1px solid var(--color-hairline)",
              padding: "2.4rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              overflowY: "auto",
            }}
          >
            <div>
              {/* Drawer Header + Step Progress */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingBottom: "1.6rem",
                  borderBottom: "1px solid var(--color-hairline)",
                }}
              >
                <span
                  className="t-eyebrow"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.8rem", color: "var(--color-ink)" }}
                >
                  <span className="accent-dot" />
                  {step === 4 ? "CONFIRMED · AUDIT BOOKED" : `STEP 0${step} OF 03 · GROWTH AUDIT`}
                </span>
                <button type="button" className="ctrl-boxed" onClick={closeInquiry}>
                  ESC
                </button>
              </div>

              {/* 3-Bar Progress Track */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.6rem", marginTop: "1.4rem" }}>
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    style={{
                      height: "0.35rem",
                      borderRadius: "999px",
                      background: step >= s ? "var(--color-ink)" : "var(--color-hairline)",
                      transition: "background-color var(--ease-ui)",
                    }}
                  />
                ))}
              </div>

              {inquiryContext.subject && step < 4 ? (
                <div
                  className="t-tag"
                  style={{
                    marginTop: "1.4rem",
                    padding: "0.7rem 1rem",
                    borderRadius: "var(--radius-sm)",
                    background: "var(--color-white)",
                    border: "1px solid var(--color-hairline)",
                    color: "var(--color-ink-70)",
                  }}
                >
                  REF: {inquiryContext.subject}
                  {inquiryContext.budgetHint ? ` · ${inquiryContext.budgetHint}` : ""}
                </div>
              ) : null}

              {/* STEP 1: Website URL + Monthly Spend */}
              {step === 1 ? (
                <form onSubmit={handleStep1} style={{ display: "flex", flexDirection: "column", gap: "2rem", marginTop: "2.2rem" }}>
                  <div>
                    <h2 className="t-title-l">Where should we start auditing?</h2>
                    <p className="t-body-sm" style={{ color: "var(--color-ink-70)", marginTop: "0.6rem" }}>
                      We inspect your landing funnel, Meta Ad Library, and pixel setup before our 20-minute teardown call.
                    </p>
                  </div>

                  <label style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                    <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>WEBSITE / STORE URL *</span>
                    <input
                      required
                      className="field-input"
                      placeholder="https://yourbrand.com"
                      value={form.website}
                      onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                    />
                  </label>

                  <div>
                    <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>MONTHLY AD SPEND *</span>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginTop: "1rem" }}>
                      {AUDIT_SPEND_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, spend: opt }))}
                          className={`ctrl-boxed${form.spend === opt ? " is-active" : ""}`}
                          style={{ height: "3.8rem" }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button type="submit" variant="primary" block rightLabel="STEP 2/3">
                    Continue to bottleneck
                  </Button>
                </form>
              ) : null}

              {/* STEP 2: Primary Challenge + Contact Details */}
              {step === 2 ? (
                <form onSubmit={handleStep2} style={{ display: "flex", flexDirection: "column", gap: "1.8rem", marginTop: "2.2rem" }}>
                  <div>
                    <h2 className="t-title-l">What is your main bottleneck?</h2>
                    <p className="t-body-sm" style={{ color: "var(--color-ink-70)", marginTop: "0.6rem" }}>
                      This routes your teardown directly to the right senior lead (Paid, CRO, SEO, or Attribution).
                    </p>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
                    {AUDIT_BOTTLENECKS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, bottleneck: b }))}
                        className={`ctrl-boxed${form.bottleneck === b ? " is-active" : ""}`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>

                  <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>YOUR NAME *</span>
                    <input
                      required
                      className="field-input"
                      placeholder="Full name"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    />
                  </label>

                  <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>WORK EMAIL *</span>
                    <input
                      required
                      type="email"
                      className="field-input"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    />
                  </label>

                  <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>MESSAGE / NOTES</span>
                    <textarea
                      className="field-textarea"
                      style={{ minHeight: "8.8rem" }}
                      placeholder="Share your target ROAS/CAC, active ad platforms, or anything specific you want us to inspect..."
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    />
                  </label>

                  <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "1rem" }}>
                    <Button variant="ghost" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button type="submit" variant="primary" block rightLabel="CALENDAR">
                      Choose call slot
                    </Button>
                  </div>
                </form>
              ) : null}

              {/* STEP 3: Cal.com / Calendly-style Direct Slot Picker */}
              {step === 3 ? (
                <form onSubmit={handleConfirmBooking} style={{ display: "flex", flexDirection: "column", gap: "2rem", marginTop: "2.2rem" }}>
                  <div>
                    <h2 className="t-title-l">Pick your 20-min audit call slot</h2>
                    <p className="t-body-sm" style={{ color: "var(--color-ink-70)", marginTop: "0.6rem" }}>
                      Direct calendar with Tariq Hasan (Founder) · Google Meet link generated immediately.
                    </p>
                  </div>

                  <div>
                    <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>SELECT DAY</span>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginTop: "1rem" }}>
                      {BOOKING_DAYS.map((day) => (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, day }))}
                          className={`ctrl-boxed${form.day === day ? " is-active" : ""}`}
                          style={{ height: "3.8rem" }}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>SELECT TIME (20 MIN · LIVE BST / UTC)</span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem", marginTop: "1rem" }}>
                      {BOOKING_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, slot }))}
                          className={`ctrl-boxed${form.slot === slot ? " is-active" : ""}`}
                          style={{ height: "4rem", justifyContent: "space-between", paddingInline: "1.4rem" }}
                        >
                          <span>{slot}</span>
                          <span>{form.slot === slot ? "SELECTED" : "OPEN"}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {auditError ? (
                    <div
                      role="alert"
                      className="t-body-sm"
                      style={{
                        padding: "1.2rem 1.4rem",
                        borderRadius: "var(--radius-sm)",
                        border: "1px solid var(--color-ink)",
                        background: "var(--color-white)",
                        color: "var(--color-ink)",
                      }}
                    >
                      {auditError}
                    </div>
                  ) : null}

                  <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "1rem" }}>
                    <Button variant="ghost" onClick={() => setStep(2)}>
                      Back
                    </Button>
                    <Button type="submit" variant="primary" block disabled={sendingAudit} rightLabel={sendingAudit ? "SENDING" : "CONFIRM"}>
                      {sendingAudit ? "Sending booking..." : "Confirm audit call"}
                    </Button>
                  </div>
                </form>
              ) : null}

              {/* STEP 4: Confirmed Calendar Booking Receipt */}
              {step === 4 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginTop: "2.4rem" }}>
                  <div
                    style={{
                      padding: "2.4rem",
                      borderRadius: "var(--radius-md)",
                      background: "var(--color-ink)",
                      color: "var(--color-white)",
                    }}
                  >
                    <span className="t-eyebrow" style={{ color: "var(--color-accent)" }}>
                      EMAIL SENT · REF #{auditRef ?? "DST"}
                    </span>
                    <h2 className="t-title-l" style={{ color: "#FFFFFF", marginTop: "0.8rem" }}>
                      Confirmed for {form.day}
                    </h2>
                    <p className="t-body-sm" style={{ color: "rgba(255,255,255,0.78)", marginTop: "0.8rem" }}>
                      {form.slot} · 20-Min Live Growth Audit with Tariq Hasan. Calendar invite + pre-call audit notes sent to {form.email}.
                    </p>
                  </div>

                  <div
                    style={{
                      background: "var(--color-white)",
                      border: "1px solid var(--color-hairline)",
                      borderRadius: "var(--radius-md)",
                      padding: "1.8rem",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.8rem",
                    }}
                  >
                    <div className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>AUDIT BRIEF SUMMARY</div>
                    <div className="t-body-sm"><strong>URL:</strong> {form.website}</div>
                    <div className="t-body-sm"><strong>Spend:</strong> {form.spend}</div>
                    <div className="t-body-sm"><strong>Focus:</strong> {form.bottleneck}</div>
                  </div>

                  <Button variant="secondary" block onClick={closeInquiry}>
                    Done — return to site
                  </Button>
                </div>
              ) : null}
            </div>

            <div
              style={{
                paddingTop: "1.6rem",
                borderTop: "1px solid var(--color-hairline)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "2rem",
              }}
            >
              <Link href="/legal/security" onClick={closeInquiry} className="t-tag link-underline" style={{ color: "var(--color-ink-50)" }}>
                MUTUAL NDA PROTECTED
              </Link>
              <span className="t-tag" style={{ color: "var(--color-ink-50)" }}>
                ZERO HARD PITCH
              </span>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
