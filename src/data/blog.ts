export type BlogCategory =
  | "Paid Media"
  | "Attribution"
  | "Retention"
  | "SEO"
  | "CRO";

export interface BlogArticle {
  slug: string;
  code: string;
  category: BlogCategory;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  keyTakeaway: string;
  relatedCaseStudySlug: string;
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    calloutLabel?: string;
    calloutCode?: string;
  }[];
}

export const BLOG_POSTS: BlogArticle[] = [
  {
    slug: "meta-account-consolidation-2026",
    code: "LOG-01",
    category: "Paid Media",
    title: "Why 40-Ad-Set Meta Accounts Burn Cash—And the 3-Campaign Structure That Scales",
    excerpt:
      "Audience micro-segmentation worked in 2019. Today it starves Meta's delivery algorithm of conversion density and inflates your new-customer CPA by 25–40%.",
    publishedAt: "2026-05-14",
    readTime: "6 MIN READ",
    author: "Tariq Hasan",
    authorRole: "Head of Paid Acquisition",
    keyTakeaway:
      "Consolidate budgets so every ad set clears at least 50 weekly conversions—let creative angles, not interest stacks, do the targeting.",
    relatedCaseStudySlug: "solstice-meta-scaling-pm1",
    sections: [
      {
        id: "fragmentation-tax",
        heading: "01 / The hidden tax of audience fragmentation",
        paragraphs: [
          "Almost every inherited ad account we audit suffers from the same legacy habit: dozens of narrow lookalike, interest, and retargeting ad sets fighting for the same buyers at $30 to $80 per day.",
          "When conversions are split across 40 buckets, none of them exit Meta's learning phase cleanly. CPMs climb, auction overlap spikes, and reporting looks volatile week to week.",
        ],
        calloutLabel: "AUDIT BENCHMARK",
        calloutCode: "ad_sets: 42 → 3 | learning_limited: 88% → 0% | nCAC: -29%",
      },
      {
        id: "three-campaign-stack",
        heading: "02 / The 3-campaign scaling architecture",
        paragraphs: [
          "We rebuild accounts around three distinct jobs: (1) a Creative Testing Sandbox using ABO so every new hook gets fair spend, (2) a Primary Advantage+ Scaling campaign holding proven winners, and (3) a Cost-Cap Margin Guardrail campaign to capture incremental volume only when efficiency clears contribution margin.",
          "Broad targeting wins because your ad creative itself filters the buyer. A comparison static calling out enterprise CFO pain points naturally attracts CFOs without manually layering 12 stale interest tags.",
        ],
        calloutLabel: "BUDGET SPLIT",
        calloutCode: "70% Winner Scaling (ASC) · 20% Creative Sandbox (ABO) · 10% Cost-Cap",
      },
      {
        id: "creative-as-targeting",
        heading: "03 / Measuring creative winners on blended MER",
        paragraphs: [
          "Never graduate an ad solely because Meta's in-platform ROAS looks high on day three. Check 3-second hook rate (>35%), outbound CTR (>1.8%), and whether scaling that creative moves total store nMER in the right direction.",
        ],
      },
    ],
  },
  {
    slug: "server-side-gtm-attribution-guide",
    code: "LOG-02",
    category: "Attribution",
    title: "Fixing Blind Ad Accounts: Moving From Browser Pixels to First-Party Server GTM & CAPI",
    excerpt:
      "Between iOS privacy restrictions, Safari ITP, and ad blockers, standard client-side pixels miss 20–35% of real conversions. Here is how to recover signal cleanly.",
    publishedAt: "2026-04-28",
    readTime: "8 MIN READ",
    author: "Nabil Karim",
    authorRole: "Lead Analytics & Attribution",
    keyTakeaway:
      "Moving tracking to a first-party subdomain Server GTM container recovers ~28% lost conversion signal while cutting mobile landing load times by over a second.",
    relatedCaseStudySlug: "meridian-tracking-attribution-og4",
    sections: [
      {
        id: "why-pixels-fail",
        heading: "01 / Why browser-only tracking under-trains your algorithms",
        paragraphs: [
          "Every missed purchase event doesn't just make your Looker report messy—it actively blinds Meta and Google Ads from learning who your highest-margin customers are.",
          "Worse, piling 8–10 third-party JavaScript pixels into the browser blocks mobile rendering right after an ad click, raising bounce rate before your headline even paints.",
        ],
        calloutLabel: "TYPICAL PIXEL AUDIT",
        calloutCode: "browser_only_match: 71.4% vs Stripe | first_party_sgtm: 99.2%",
      },
      {
        id: "first-party-pipeline",
        heading: "02 / First-party subdomain & deduplication discipline",
        paragraphs: [
          "Deploy your Server GTM container on a first-party subdomain (e.g., t.yourdomain.com) so cookies remain first-party and resilient. Pass a deterministic event_id from both browser and server payloads so Meta CAPI and GA4 deduplicate purchases cleanly with zero double-counting.",
        ],
        calloutLabel: "DEDUP CONTRACT",
        calloutCode: "event_id: 'ord_94821_purchase' → CAPI dedup_rate: 99.7% | EMQ: 9.2",
      },
      {
        id: "stripe-reconciliation",
        heading: "03 / Reconciling ad platforms against actual bank revenue",
        paragraphs: [
          "Platform dashboards will always claim credit for overlapping clicks. Anchor your Monday growth review on Blended MER (Total Revenue / Total Ad Spend) and New-Customer CAC reconciled directly against Shopify or Stripe.",
        ],
      },
    ],
  },
  {
    slug: "google-ads-offline-conversion-bidding",
    code: "LOG-03",
    category: "Paid Media",
    title: "Stop Optimizing Google Ads for Cheap Form Fills: Syncing HubSpot SQLs via OCI",
    excerpt:
      "If your B2B Google Ads account bids on raw 'Thank You' page loads, Smart Bidding will happily find the cheapest unqualified leads on the internet.",
    publishedAt: "2026-04-11",
    readTime: "7 MIN READ",
    author: "Tariq Hasan",
    authorRole: "Head of Paid Acquisition",
    keyTakeaway:
      "Capture GCLID on every form fill, pass it into HubSpot or Salesforce, and feed qualified SQL & Closed-Won values back to Google Ads via Offline Conversion Imports.",
    relatedCaseStudySlug: "kestrel-google-search-pm2",
    sections: [
      {
        id: "cheap-lead-trap",
        heading: "01 / The cheap-lead death spiral in B2B Search",
        paragraphs: [
          "When you tell Target CPA to optimize for form submissions without quality weights, Google shifts spend toward broad, low-intent queries and Display Network placements that inflate lead volume while starving your sales team of real pipeline.",
        ],
      },
      {
        id: "oci-implementation",
        heading: "02 / Wiring HubSpot deal stages back into Google Ads",
        paragraphs: [
          "Persist the GCLID parameter in a hidden form field from landing to submission. Once a sales rep marks a contact as SQL or Closed-Won, push a weighted conversion event back to Google Ads automatically.",
          "Within 30 days, Google's bidding model shifts budget away from student/job-seeker queries straight into high-contract commercial searches.",
        ],
        calloutLabel: "VALUE WEIGHTING",
        calloutCode: "MQL: $0 (observe) · SQL: $450 · Closed-Won: Actual Deal Value",
      },
    ],
  },
  {
    slug: "klaviyo-deliverability-primary-tab",
    code: "LOG-04",
    category: "Retention",
    title: "How We Moved 8 DTC Brands Out of Gmail Promotions Into the Primary Tab",
    excerpt:
      "Great email copy cannot generate revenue if 60% of subscribers never see it. Here is the exact technical and editorial checklist behind 50%+ open rates.",
    publishedAt: "2026-03-22",
    readTime: "5 MIN READ",
    author: "Farhana Chowdhury",
    authorRole: "Retention & Lifecycle Director",
    keyTakeaway:
      "Pair strict DMARC/DKIM domain alignment and 90-day sunsetting with lightweight, high-text-ratio editorial layouts instead of heavy all-image promo flyers.",
    relatedCaseStudySlug: "atelier-klaviyo-retention-og2",
    sections: [
      {
        id: "domain-hygiene",
        heading: "01 / Technical domain hygiene first",
        paragraphs: [
          "Before touching a single flow, verify your dedicated sending domain, SPF, DKIM, and DMARC enforcement. Then immediately stop blasting unengaged 180-day non-openers—Gmail punishes sender reputation for low engagement faster than anything else.",
        ],
        calloutLabel: "ENGAGEMENT TIERS",
        calloutCode: "Core Sends: 30/60d Engaged · Sunset Flow: 120d Inactive · Spam < 0.02%",
      },
      {
        id: "editorial-ratio",
        heading: "02 / Mix plain-text founder notes into your flow cadence",
        paragraphs: [
          "Heavy 12-slice JPEG image emails scream 'mass promotion' to inbox filters. Mixing crisp monochrome typography with genuine plain-text check-ins inside your Welcome and Post-Purchase flows consistently lifts reply rates and primary-tab placement.",
        ],
      },
    ],
  },
  {
    slug: "commercial-seo-vs-fluff-blogs",
    code: "LOG-05",
    category: "SEO",
    title: "Why Top-of-Funnel AI Blog Posts Don't Convert—Build Commercial Search Hubs First",
    excerpt:
      "Publishing 50 generic 'What is X?' articles brings vanity traffic and zero pipeline. Invert the SEO funnel and capture buyers who already have budget.",
    publishedAt: "2026-02-19",
    readTime: "6 MIN READ",
    author: "Rafiul Islam",
    authorRole: "Technical SEO Lead",
    keyTakeaway:
      "Ship comparison pages, alternative hubs, category/location matrices, and pricing explainers first—they convert 6–10x higher than broad educational glossaries.",
    relatedCaseStudySlug: "veridian-seo-engine-og1",
    sections: [
      {
        id: "inverted-funnel",
        heading: "01 / Start at the bottom of the search funnel",
        paragraphs: [
          "AI Overviews now absorb most shallow definition queries. Meanwhile, high-intent buyers still click deep into specific comparison pages, transparent pricing breakdowns, and regional service directories.",
        ],
        calloutLabel: "INTENT CONVERSION GAP",
        calloutCode: "TOFU Glossary: 0.3% CVR · BOFU Comparison/Hub: 4.8%–6.2% CVR",
      },
      {
        id: "crawl-discipline",
        heading: "02 / Prune thin parameter URLs before scaling pages",
        paragraphs: [
          "Fix canonical chains, strip dead filter URLs from your index, and build clean internal links from authority pages straight into your highest-margin landing hubs.",
        ],
      },
    ],
  },
  {
    slug: "cro-mobile-pdp-teardown",
    code: "LOG-06",
    category: "CRO",
    title: "The 5-Second Mobile Funnel Test: What Actually Lifts Checkout Conversion by 30%+",
    excerpt:
      "Button colors rarely move revenue. Clarity on shipping, proof above the fold, and frictionless mobile cart UX move revenue every single time.",
    publishedAt: "2026-01-30",
    readTime: "6 MIN READ",
    author: "Farhana Chowdhury",
    authorRole: "Retention & Lifecycle Director",
    keyTakeaway:
      "Audit your top paid landing pages on a real mid-range phone over 4G. If a cold visitor cannot tell what you sell, why to trust you, and what delivery costs in 5 seconds, fix that before spending more on ads.",
    relatedCaseStudySlug: "forma-cro-funnel-pm3",
    sections: [
      {
        id: "above-the-fold",
        heading: "01 / Answer the three unspoken buyer objections immediately",
        paragraphs: [
          "On mobile screens, 70%+ of cold paid traffic decides whether to stay or bounce in the first viewport. Surface (1) clear concrete outcome, (2) verified social proof, and (3) transparent pricing/delivery/warranty expectations right beside the primary CTA.",
        ],
        calloutLabel: "CRO PRIORITY ORDER",
        calloutCode: "1. Offer & Clarity · 2. Mobile Speed (<0.9s) · 3. Cart Friction · 4. Visual Polish",
      },
      {
        id: "measure-rpv",
        heading: "02 / Judge every split test on Revenue Per Visitor (RPV)",
        paragraphs: [
          "A test that raises conversion rate by discounting heavily can still hurt profit. Always track Revenue Per Visitor and contribution margin alongside CVR so every rollout compounds the bottom line.",
        ],
      },
    ],
  },
];
