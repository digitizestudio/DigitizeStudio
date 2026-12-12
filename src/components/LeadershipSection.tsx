"use client";

import React from "react";
import { LEADERSHIP_TEAM } from "@/data/studio";

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      style={{
        background: "var(--color-white)",
        borderTop: "1px solid var(--color-hairline)",
        borderBottom: "1px solid var(--color-hairline)",
        paddingBlock: "7.2rem",
      }}
      aria-label="Senior leadership and operators"
    >
      <div className="shell">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1.6rem",
            paddingBottom: "2.4rem",
            borderBottom: "1px solid var(--color-ink)",
          }}
        >
          <div style={{ maxWidth: "78rem" }}>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              LEADERSHIP &amp; CORE OPERATORS · NO JUNIOR HANDOFFS
            </span>
            <h2 className="t-title-xl" style={{ marginTop: "0.6rem" }}>
              The senior specialists directly managing your ad accounts &amp; funnels
            </h2>
          </div>
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            MAX 6 ACTIVE RETAINERS PER POD
          </span>
        </div>

        <div
          className="team-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "2.4rem",
            marginTop: "3.6rem",
          }}
        >
          {LEADERSHIP_TEAM.map((member) => (
            <article
              key={member.name}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "1.8rem",
                background: "var(--color-bg)",
                border: "1px solid var(--color-hairline)",
                borderRadius: "var(--radius-md)",
                padding: "1.8rem",
              }}
            >
              <div>
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "1 / 1",
                    borderRadius: "var(--radius-sm)",
                    overflow: "hidden",
                    background: "var(--color-media)",
                  }}
                >
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top center",
                      display: "block",
                      filter: "grayscale(100%) contrast(1.04)",
                    }}
                  />
                  <span
                    className="t-tag"
                    style={{
                      position: "absolute",
                      bottom: "1rem",
                      left: "1rem",
                      padding: "0.35rem 0.7rem",
                      borderRadius: "var(--radius-sm)",
                      background: "rgba(0, 0, 0, 0.85)",
                      color: "#FFFFFF",
                    }}
                  >
                    {member.credential}
                  </span>
                </div>

                <h3 className="t-subtitle" style={{ marginTop: "1.8rem" }}>
                  {member.name}
                </h3>
                <div className="t-eyebrow" style={{ color: "var(--color-ink-50)", marginTop: "0.4rem" }}>
                  {member.role}
                </div>
                <p className="t-body-sm" style={{ color: "var(--color-ink-70)", marginTop: "1.2rem" }}>
                  {member.bio}
                </p>
              </div>

              <div style={{ paddingTop: "1.2rem", borderTop: "1px solid var(--color-hairline)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="t-tag" style={{ color: "var(--color-ink-40)" }}>DIRECT ACCOUNT LEAD</span>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="t-eyebrow link-underline"
                  style={{ color: "var(--color-ink)" }}
                >
                  LINKEDIN ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1180px) {
          .team-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 600px) {
          .team-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
