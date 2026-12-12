"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BLOG_POSTS, type BlogCategory } from "@/data/blog";
import { Button } from "./Button";

const CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "Paid Media",
  "Attribution",
  "Retention",
  "SEO",
  "CRO",
];

export function BlogIndexClient() {
  const [activeCategory, setActiveCategory] = useState<"All" | BlogCategory>("All");
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catOk = activeCategory === "All" || post.category === activeCategory;
      const queryOk =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q) ||
        post.keyTakeaway.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [activeCategory, query]);

  const leadPost = filtered[0] ?? BLOG_POSTS[0];
  const restPosts = activeCategory === "All" && !query.trim() ? filtered.slice(1) : filtered;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <div className="shell" style={{ paddingTop: "clamp(4rem, 5vw, 6.4rem)" }}>
      {/* Editorial Blog Header */}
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
            <Link href="/">HOME</Link> / <span style={{ color: "var(--color-ink)" }}>BLOG &amp; PLAYBOOKS</span>
          </nav>
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            {String(filtered.length).padStart(2, "0")} PUBLISHED NOTES · ZERO FLUFF
          </span>
        </div>

        <h1 className="t-display" style={{ marginTop: "1.6rem" }}>
          Growth Journal
        </h1>
        <p className="t-body" style={{ color: "var(--color-ink-70)", maxWidth: "74rem", marginTop: "1.2rem" }}>
          Field notes, channel teardowns, and attribution playbooks written directly by the media buyers, CRO strategists, and analysts running campaigns at Digitize Studio.
        </p>

        {/* Filter Tabs + Search Input */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1.6rem",
            marginTop: "2.8rem",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`ctrl-boxed${activeCategory === cat ? " is-active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter notes (Meta, CAPI, Klaviyo, SEO)..."
            aria-label="Search blog posts"
            className="field-input"
            style={{ width: "min(34rem, 100%)", height: "3.8rem" }}
          />
        </div>
      </header>

      {/* Featured Lead Essay (shown on default unfiltered view) */}
      {activeCategory === "All" && !query.trim() ? (
        <section style={{ paddingTop: "3.6rem", paddingBottom: "4rem" }}>
          <div
            className="lead-essay-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.55fr) minmax(32rem, 1fr)",
              gap: "3.2rem",
              background: "var(--color-white)",
              border: "1px solid var(--color-hairline)",
              borderRadius: "var(--radius-lg)",
              padding: "clamp(2.4rem, 3.5vw, 4rem)",
              alignItems: "stretch",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "2rem" }}>
              <div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "1.2rem", alignItems: "center" }}>
                  <span
                    className="t-tag"
                    style={{
                      padding: "0.3rem 0.7rem",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--color-ink)",
                      color: "var(--color-white)",
                    }}
                  >
                    FEATURED · {leadPost.code}
                  </span>
                  <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                    {leadPost.category} · {leadPost.readTime} · {leadPost.publishedAt}
                  </span>
                </div>

                <h2 className="t-title-xl" style={{ marginTop: "1.8rem" }}>
                  <Link href={`/blog/${leadPost.slug}`}>{leadPost.title}</Link>
                </h2>
                <p className="t-body" style={{ color: "var(--color-ink-70)", marginTop: "1.4rem", maxWidth: "68rem" }}>
                  {leadPost.excerpt}
                </p>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.6rem", paddingTop: "1.8rem", borderTop: "1px solid var(--color-hairline)" }}>
                <div>
                  <div className="t-body-sm" style={{ color: "var(--color-ink)", fontWeight: 700 }}>
                    {leadPost.author}
                  </div>
                  <div className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                    {leadPost.authorRole}
                  </div>
                </div>
                <Button href={`/blog/${leadPost.slug}`} variant="primary" rightLabel={leadPost.readTime}>
                  Read full essay
                </Button>
              </div>
            </div>

            <div
              style={{
                background: "var(--color-bg)",
                border: "1px solid var(--color-hairline)",
                borderRadius: "var(--radius-md)",
                padding: "2.4rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "2rem",
              }}
            >
              <div>
                <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                  KEY TAKEAWAY
                </span>
                <p className="t-subtitle" style={{ marginTop: "1.2rem", lineHeight: 1.35 }}>
                  &ldquo;{leadPost.keyTakeaway}&rdquo;
                </p>
              </div>

              <div
                style={{
                  background: "#0E0E0E",
                  color: "#FFFFFF",
                  borderRadius: "var(--radius-sm)",
                  padding: "1.4rem 1.6rem",
                }}
              >
                <span className="t-tag" style={{ color: "var(--color-accent)" }}>
                  {leadPost.sections[0].calloutLabel}
                </span>
                <div className="t-mono" style={{ marginTop: "0.6rem", color: "rgba(255,255,255,0.9)" }}>
                  {leadPost.sections[0].calloutCode}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Full-Width Hairline Article Ledger */}
      <section style={{ paddingTop: activeCategory === "All" && !query.trim() ? "1.6rem" : "3.6rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: "1.4rem",
            borderBottom: "1px solid var(--color-ink)",
          }}
        >
          <span className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
            ALL FIELD NOTES &amp; PLAYBOOKS
          </span>
          <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
            SORTED NEWEST FIRST
          </span>
        </div>

        {restPosts.length === 0 ? (
          <div style={{ paddingBlock: "4.8rem", textAlign: "center" }}>
            <p className="t-subtitle">No journal notes match that filter.</p>
            <div style={{ marginTop: "1.6rem" }}>
              <Button
                variant="secondary"
                onClick={() => {
                  setActiveCategory("All");
                  setQuery("");
                }}
              >
                Reset filters
              </Button>
            </div>
          </div>
        ) : (
          <div>
            {restPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="blog-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "9rem minmax(0, 1.8fr) 14rem 13rem 3rem",
                  gap: "2.4rem",
                  alignItems: "center",
                  padding: "2.6rem 1.2rem",
                  borderBottom: "1px solid var(--color-hairline)",
                  transition: "background-color var(--ease-ui), padding-left var(--ease-ui)",
                }}
              >
                <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
                  {post.code}
                </span>
                <div style={{ minWidth: 0 }}>
                  <h3 className="t-title-l" style={{ fontSize: "2.3rem" }}>
                    {post.title}
                  </h3>
                  <p className="t-body-sm" style={{ color: "var(--color-ink-70)", margin: "0.8rem 0 0", maxWidth: "74rem" }}>
                    {post.excerpt}
                  </p>
                </div>
                <span className="t-eyebrow blog-row__hide-sm" style={{ color: "var(--color-ink)" }}>
                  {post.category}
                </span>
                <div className="blog-row__hide-sm" style={{ textAlign: "right" }}>
                  <div className="t-eyebrow" style={{ color: "var(--color-ink)" }}>
                    {post.readTime}
                  </div>
                  <div className="t-tag" style={{ color: "var(--color-ink-40)", marginTop: "0.3rem" }}>
                    {post.publishedAt}
                  </div>
                </div>
                <span className="t-mono blog-row__hide-sm" style={{ color: "var(--color-ink)", textAlign: "right" }}>
                  →
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Compact Editorial Dispatch Subscribe Strip */}
      <section
        style={{
          marginTop: "5.6rem",
          background: "var(--color-white)",
          border: "1px solid var(--color-hairline)",
          borderRadius: "var(--radius-lg)",
          padding: "clamp(2.4rem, 3vw, 3.6rem)",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1fr)",
          gap: "2.8rem",
          alignItems: "center",
        }}
        className="dispatch-grid"
      >
        <div>
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            BI-WEEKLY GROWTH DISPATCH
          </span>
          <h2 className="t-title-l" style={{ marginTop: "0.6rem" }}>
            One real ad-account or CRO teardown every two weeks.
          </h2>
          <p className="t-body-sm" style={{ color: "var(--color-ink-70)", margin: "0.6rem 0 0" }}>
            No generic agency newsletters—just actual test results, Server GTM fixes, and creative hooks working right now.
          </p>
        </div>

        {subscribed ? (
          <div
            style={{
              padding: "1.6rem 2rem",
              borderRadius: "var(--radius-md)",
              background: "var(--color-ink)",
              color: "var(--color-white)",
            }}
          >
            <span className="t-eyebrow" style={{ color: "var(--color-accent)" }}>
              SUBSCRIBED
            </span>
            <p className="t-body-sm" style={{ margin: "0.4rem 0 0", opacity: 0.85 }}>
              You are on the bi-weekly Digitize Studio growth dispatch.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubscribe}
            style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "1rem" }}
            className="dispatch-form"
          >
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              aria-label="Work email for growth dispatch"
              className="field-input"
            />
            <Button type="submit" variant="primary">
              Subscribe
            </Button>
          </form>
        )}
      </section>

      <style jsx>{`
        .blog-row:hover {
          background-color: var(--color-white);
          padding-left: 2rem !important;
        }
        @media (max-width: 1024px) {
          .lead-essay-grid,
          .dispatch-grid {
            grid-template-columns: 1fr !important;
          }
          .blog-row {
            grid-template-columns: 7rem 1fr !important;
          }
          .blog-row__hide-sm {
            display: none !important;
          }
        }
        @media (max-width: 600px) {
          .dispatch-form {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
