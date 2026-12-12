"use client";

import React, { useState } from "react";

interface ClientLogo {
  id: string;
  name: string;
  sector: string;
  svg: React.ReactNode;
}

const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: "solstice",
    name: "Solstice Audio",
    sector: "DTC HARDWARE",
    svg: (
      <svg width="176" height="32" viewBox="0 0 176 32" fill="none" aria-hidden="true">
        <circle cx="15" cy="16" r="10.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="15" cy="16" r="5.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="15" cy="16" r="2" fill="currentColor" />
        <line x1="2.5" y1="16" x2="7" y2="16" stroke="currentColor" strokeWidth="1.5" />
        <line x1="23" y1="16" x2="27.5" y2="16" stroke="currentColor" strokeWidth="1.5" />
        <text x="35" y="21" fill="currentColor" fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.06em">
          SOLSTICE
        </text>
        <text x="122" y="21" fill="currentColor" fontFamily="JetBrains Mono, monospace" fontWeight="400" fontSize="10" letterSpacing="0.08em" opacity="0.72">
          AUDIO
        </text>
      </svg>
    ),
  },
  {
    id: "kestrel",
    name: "Kestrel Logistics",
    sector: "B2B FREIGHT",
    svg: (
      <svg width="172" height="32" viewBox="0 0 172 32" fill="none" aria-hidden="true">
        <path d="M4 23L15 7H22L11 23H4Z" fill="currentColor" />
        <path d="M14 23L21 13H28L21 23H14Z" fill="currentColor" opacity="0.55" />
        <text x="36" y="21" fill="currentColor" fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight="700" fontSize="15.5" letterSpacing="0.05em">
          KESTREL
        </text>
        <text x="118" y="21" fill="currentColor" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="0.06em" opacity="0.65">
          LOG.
        </text>
      </svg>
    ),
  },
  {
    id: "forma",
    name: "Forma Retail",
    sector: "E-COMMERCE",
    svg: (
      <svg width="154" height="32" viewBox="0 0 154 32" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="20" height="20" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9 21V11H19" stroke="currentColor" strokeWidth="1.8" />
        <line x1="9" y1="16" x2="16" y2="16" stroke="currentColor" strokeWidth="1.8" />
        <text x="33" y="21" fill="currentColor" fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight="700" fontSize="16" letterSpacing="0.14em">
          FORMA
        </text>
      </svg>
    ),
  },
  {
    id: "veridian",
    name: "Veridian Health",
    sector: "HEALTHTECH",
    svg: (
      <svg width="176" height="32" viewBox="0 0 176 32" fill="none" aria-hidden="true">
        <polygon points="15,4 26,16 15,28 4,16" stroke="currentColor" strokeWidth="1.7" />
        <line x1="15" y1="11" x2="15" y2="21" stroke="currentColor" strokeWidth="2" />
        <line x1="10" y1="16" x2="20" y2="16" stroke="currentColor" strokeWidth="2" />
        <text x="34" y="21" fill="currentColor" fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight="700" fontSize="16.5" letterSpacing="-0.02em">
          veridian
        </text>
        <text x="108" y="21" fill="currentColor" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="0.06em" opacity="0.7">
          HEALTH
        </text>
      </svg>
    ),
  },
  {
    id: "nordkapp",
    name: "Nordkapp Financial",
    sector: "FINTECH",
    svg: (
      <svg width="174" height="32" viewBox="0 0 174 32" fill="none" aria-hidden="true">
        <path d="M4 24L14 6L24 24H4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter" />
        <path d="M10.5 24L14 17.5L17.5 24H10.5Z" fill="currentColor" />
        <text x="33" y="21" fill="currentColor" fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.08em">
          NORDKAPP
        </text>
      </svg>
    ),
  },
  {
    id: "atelier",
    name: "Atelier Objects",
    sector: "DTC LIFESTYLE",
    svg: (
      <svg width="176" height="32" viewBox="0 0 176 32" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="20" height="20" rx="10" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="14" cy="16" r="3.5" fill="currentColor" />
        <text x="32" y="21" fill="currentColor" fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight="700" fontSize="14.5" letterSpacing="0.16em">
          ATELIER
        </text>
        <text x="119" y="21" fill="currentColor" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="0.05em" opacity="0.65">
          OBJ.
        </text>
      </svg>
    ),
  },
  {
    id: "monolith",
    name: "Monolith Gear",
    sector: "PRO GEAR",
    svg: (
      <svg width="172" height="32" viewBox="0 0 172 32" fill="none" aria-hidden="true">
        <rect x="4" y="7" width="4.5" height="18" fill="currentColor" />
        <rect x="11.5" y="7" width="4.5" height="18" fill="currentColor" />
        <rect x="19" y="7" width="4.5" height="18" fill="currentColor" />
        <text x="32" y="21" fill="currentColor" fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight="700" fontSize="15.5" letterSpacing="0.07em">
          MONOLITH
        </text>
      </svg>
    ),
  },
  {
    id: "meridian",
    name: "Meridian SaaS",
    sector: "CLOUD SAAS",
    svg: (
      <svg width="170" height="32" viewBox="0 0 170 32" fill="none" aria-hidden="true">
        <circle cx="14" cy="16" r="10" stroke="currentColor" strokeWidth="1.7" />
        <ellipse cx="14" cy="16" rx="4.5" ry="10" stroke="currentColor" strokeWidth="1.4" />
        <line x1="4" y1="16" x2="24" y2="16" stroke="currentColor" strokeWidth="1.4" />
        <text x="32" y="21" fill="currentColor" fontFamily="Helvetica Neue, Arial, sans-serif" fontWeight="700" fontSize="16" letterSpacing="0.02em">
          Meridian
        </text>
        <text x="109" y="21" fill="currentColor" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="0.08em" opacity="0.68">
          SAAS
        </text>
      </svg>
    ),
  },
];

const PARTNER_BADGES = [
  {
    title: "Meta Business Partner",
    sub: "CAPI & Performance Scaling",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M7.5 16.5C4.8 16.5 3 14.3 3 11.7C3 9.2 4.7 7.5 7 7.5C9.5 7.5 11.3 10.4 12 12C12.7 13.6 14.5 16.5 17 16.5C19.3 16.5 21 14.8 21 12.3C21 9.7 19.2 7.5 16.5 7.5C14.3 7.5 12.9 9.5 12 12C11.1 14.5 9.7 16.5 7.5 16.5Z" />
      </svg>
    ),
  },
  {
    title: "Google Partner",
    sub: "Search, Shopping & OCI",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M20 12.2C20 16.8 16.7 20 12.2 20C7.7 20 4 16.4 4 12C4 7.6 7.7 4 12.2 4C14.4 4 16.3 4.8 17.7 6.1" />
        <path d="M12.2 12H20" />
      </svg>
    ),
  },
  {
    title: "Klaviyo Master Partner",
    sub: "Lifecycle Email & SMS",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M4 6H20L15.5 12L20 18H4V6Z" strokeLinejoin="miter" />
      </svg>
    ),
  },
  {
    title: "Shopify Plus Partner",
    sub: "CRO & Storefront Growth",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M5 8H19L18 20H6L5 8Z" strokeLinejoin="miter" />
        <path d="M9 8V6.5C9 4.8 10.3 3.5 12 3.5C13.7 3.5 15 4.8 15 6.5V8" />
      </svg>
    ),
  },
];

export function TrustStrip() {
  const [layout, setLayout] = useState<"slider" | "grid">("slider");

  return (
    <section
      aria-label="Client brands and official platform partnerships"
      style={{
        borderTop: "1px solid var(--color-hairline)",
        borderBottom: "1px solid var(--color-hairline)",
        background: "var(--color-white)",
        paddingBlock: "4rem",
      }}
    >
      <div className="shell" style={{ display: "flex", flexDirection: "column", gap: "3.2rem" }}>
        {/* Header Bar with Slider / Grid Toggle */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1.2rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "1.4rem", flexWrap: "wrap" }}>
            <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
              TRUSTED BY HIGH-GROWTH DTC &amp; B2B BRANDS
            </span>
            <span className="t-tag" style={{ color: "var(--color-ink-40)" }}>
              $28M+ TRACKED AD SPEND · 08 PARTNER BRANDS
            </span>
          </div>

          <div role="group" aria-label="Logo display layout" style={{ display: "inline-flex", gap: "0.4rem" }}>
            <button
              type="button"
              className={`ctrl-boxed${layout === "slider" ? " is-active" : ""}`}
              onClick={() => setLayout("slider")}
            >
              Slider
            </button>
            <button
              type="button"
              className={`ctrl-boxed${layout === "grid" ? " is-active" : ""}`}
              onClick={() => setLayout("grid")}
            >
              Grid
            </button>
          </div>
        </div>

        {/* Row 1: Grayscale Official Brand Logo Slider OR Structured 4x2 Grid */}
        {layout === "slider" ? (
          <div className="logo-marquee-viewport" aria-label="Client brand logos slider">
            <div className="logo-marquee-track">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((brand, idx) => (
                <div
                  key={`${brand.id}-${idx}`}
                  className="client-logo-item"
                  title={`${brand.name} — ${brand.sector}`}
                  style={{
                    minWidth: "26rem",
                    padding: "2.6rem 3.2rem",
                    borderRight: "1px solid var(--color-hairline)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.7rem",
                  }}
                >
                  {brand.svg}
                  <span className="t-tag" style={{ fontSize: "0.95rem", color: "var(--color-ink-40)" }}>
                    {brand.sector}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            className="client-logo-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              borderTop: "1px solid var(--color-hairline)",
              borderLeft: "1px solid var(--color-hairline)",
            }}
          >
            {CLIENT_LOGOS.map((brand) => (
              <div
                key={brand.id}
                className="client-logo-item"
                title={`${brand.name} — ${brand.sector}`}
                style={{
                  padding: "2.8rem 2rem",
                  borderRight: "1px solid var(--color-hairline)",
                  borderBottom: "1px solid var(--color-hairline)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.8rem",
                }}
              >
                {brand.svg}
                <span className="t-tag" style={{ fontSize: "0.95rem", color: "var(--color-ink-40)" }}>
                  {brand.sector}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Row 2: Official Platform Partner Badges with Monochrome Vector Marks */}
        <div
          className="partner-badge-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "1.6rem",
          }}
        >
          {PARTNER_BADGES.map((badge) => (
            <div
              key={badge.title}
              style={{
                background: "var(--color-bg)",
                border: "1px solid var(--color-hairline)",
                borderRadius: "var(--radius-md)",
                padding: "1.6rem 1.8rem",
                display: "flex",
                alignItems: "center",
                gap: "1.4rem",
              }}
            >
              <span
                style={{
                  width: "3.8rem",
                  height: "3.8rem",
                  borderRadius: "var(--radius-sm)",
                  background: "var(--color-ink)",
                  color: "var(--color-white)",
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                }}
              >
                {badge.icon}
              </span>
              <div>
                <div className="t-body-sm" style={{ color: "var(--color-ink)", fontWeight: 700 }}>
                  {badge.title}
                </div>
                <div className="t-tag" style={{ color: "var(--color-ink-50)", marginTop: "0.2rem" }}>
                  {badge.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1100px) {
          .client-logo-grid,
          .partner-badge-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 600px) {
          .client-logo-grid,
          .partner-badge-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
