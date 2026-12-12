import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blog";
import { PROJECTS } from "@/data/studio";
import { Button } from "@/components/Button";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Journal — Digitize Studio" };
  return {
    title: `${post.title} — Digitize Studio`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = BLOG_POSTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const post = BLOG_POSTS[idx];
  const prevPost = BLOG_POSTS[(idx - 1 + BLOG_POSTS.length) % BLOG_POSTS.length];
  const nextPost = BLOG_POSTS[(idx + 1) % BLOG_POSTS.length];
  const relatedCase = PROJECTS.find((p) => p.slug === post.relatedCaseStudySlug);

  return (
    <article className="shell" style={{ paddingTop: "clamp(3.6rem, 5vw, 5.6rem)" }}>
      {/* Editorial Essay Header */}
      <header
        style={{
          paddingBottom: "3.2rem",
          borderBottom: "1px solid var(--color-ink)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <Link href="/blog" className="t-eyebrow link-underline" style={{ color: "var(--color-ink)" }}>
            ← BACK TO GROWTH JOURNAL
          </Link>
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            {post.code} · {post.category} · {post.readTime} · {post.publishedAt}
          </span>
        </div>

        <h1 className="t-display" style={{ marginTop: "2rem" }}>
          {post.title}
        </h1>
        <p className="t-body" style={{ color: "var(--color-ink-70)", maxWidth: "82rem", marginTop: "1.6rem", fontSize: "1.8rem" }}>
          {post.excerpt}
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "2.4rem",
            marginTop: "2.8rem",
            paddingTop: "1.8rem",
            borderTop: "1px solid var(--color-hairline)",
          }}
        >
          <div>
            <span className="t-tag" style={{ color: "var(--color-ink-40)", display: "block" }}>AUTHOR</span>
            <span className="t-body-sm" style={{ color: "var(--color-ink)", fontWeight: 700 }}>{post.author}</span>
          </div>
          <div>
            <span className="t-tag" style={{ color: "var(--color-ink-40)", display: "block" }}>ROLE</span>
            <span className="t-body-sm" style={{ color: "var(--color-ink-70)" }}>{post.authorRole}</span>
          </div>
          <div>
            <span className="t-tag" style={{ color: "var(--color-ink-40)", display: "block" }}>CATEGORY</span>
            <span className="t-body-sm" style={{ color: "var(--color-ink-70)" }}>{post.category}</span>
          </div>
        </div>
      </header>

      {/* 2-Column Reading Layout */}
      <div
        className="grid grid-cols-1 lg:grid-cols-[minmax(28rem,0.34fr)_1fr]"
        style={{
          gap: "4.8rem",
          marginTop: "4.8rem",
          alignItems: "start",
        }}
      >
        {/* Left Sticky Rail: Outline, Takeaway & Related Case Study */}
        <aside style={{ position: "sticky", top: "8.8rem", display: "flex", flexDirection: "column", gap: "2.4rem" }}>
          <nav aria-label="Essay sections" style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            <span className="t-eyebrow" style={{ color: "var(--color-ink-40)" }}>
              IN THIS NOTE
            </span>
            {post.sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="t-mono"
                style={{
                  color: "var(--color-ink-70)",
                  paddingBlock: "0.5rem",
                  borderBottom: "1px solid var(--color-hairline)",
                }}
              >
                {sec.heading}
              </a>
            ))}
          </nav>

          <div
            style={{
              background: "var(--color-white)",
              border: "1px solid var(--color-hairline)",
              borderRadius: "var(--radius-md)",
              padding: "2rem",
            }}
          >
            <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
              SUMMARY TAKEAWAY
            </span>
            <p className="t-body-sm" style={{ margin: "1rem 0 0", color: "var(--color-ink)", lineHeight: 1.55 }}>
              {post.keyTakeaway}
            </p>
          </div>

          {relatedCase ? (
            <div
              style={{
                background: "var(--color-ink)",
                color: "var(--color-white)",
                borderRadius: "var(--radius-md)",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.2rem",
              }}
            >
              <span className="t-eyebrow" style={{ color: "var(--color-accent)" }}>
                APPLIED IN PRODUCTION · {relatedCase.headlineMetric}
              </span>
              <div className="t-subtitle" style={{ color: "#ffffff" }}>
                {relatedCase.shortTitle}
              </div>
              <p className="t-body-sm" style={{ color: "rgba(255,255,255,0.72)", margin: 0 }}>
                See the full campaign metrics and funnel blueprint behind this framework.
              </p>
              <Button href={`/work/${relatedCase.slug}`} variant="inverted" block rightLabel="READ">
                View case study
              </Button>
            </div>
          ) : null}
        </aside>

        {/* Right Essay Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "4.8rem", maxWidth: "82rem" }}>
          {post.sections.map((sec) => (
            <section key={sec.id} id={sec.id} style={{ display: "flex", flexDirection: "column", gap: "1.6rem" }}>
              <h2 className="t-title-l">{sec.heading}</h2>
              {sec.paragraphs.map((para, pIdx) => (
                <p key={pIdx} className="t-body" style={{ margin: 0, color: "var(--color-ink-70)", lineHeight: 1.7 }}>
                  {para}
                </p>
              ))}
              {sec.calloutCode ? (
                <div
                  style={{
                    marginTop: "0.8rem",
                    background: "var(--color-white)",
                    border: "1px solid var(--color-hairline)",
                    borderLeft: "3px solid var(--color-ink)",
                    borderRadius: "var(--radius-sm)",
                    padding: "1.6rem 2rem",
                  }}
                >
                  <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
                    {sec.calloutLabel}
                  </span>
                  <div className="t-mono" style={{ color: "var(--color-ink)", marginTop: "0.6rem" }}>
                    {sec.calloutCode}
                  </div>
                </div>
              ) : null}
            </section>
          ))}
        </div>
      </div>

      {/* Previous / Next Essay Pager */}
      <nav
        aria-label="Journal pagination"
        className="grid grid-cols-1 md:grid-cols-2"
        style={{
          gap: "2.4rem",
          marginTop: "7.2rem",
          paddingTop: "3.2rem",
          borderTop: "1px solid var(--color-ink)",
        }}
      >
        <Link
          href={`/blog/${prevPost.slug}`}
          style={{
            padding: "2.2rem",
            background: "var(--color-white)",
            border: "1px solid var(--color-hairline)",
            borderRadius: "var(--radius-md)",
            display: "flex",
            flexDirection: "column",
            gap: "0.6rem",
          }}
        >
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            ← PREVIOUS NOTE
          </span>
          <span className="t-subtitle">{prevPost.title}</span>
        </Link>

        <Link
          href={`/blog/${nextPost.slug}`}
          style={{
            padding: "2.2rem",
            background: "var(--color-white)",
            border: "1px solid var(--color-hairline)",
            borderRadius: "var(--radius-md)",
            display: "flex",
            flexDirection: "column",
            gap: "0.6rem",
            textAlign: "right",
          }}
        >
          <span className="t-eyebrow" style={{ color: "var(--color-ink-50)" }}>
            NEXT NOTE →
          </span>
          <span className="t-subtitle">{nextPost.title}</span>
        </Link>
      </nav>
    </article>
  );
}
