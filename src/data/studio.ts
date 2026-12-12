export type CurrencyCode = "USD" | "EUR" | "GBP" | "BDT";

export const CURRENCIES: Record<
  CurrencyCode,
  { symbol: string; label: string; rate: number; suffix?: boolean }
> = {
  USD: { symbol: "$", label: "United States (USD $)", rate: 1 },
  EUR: { symbol: "€", label: "Europe (EUR €)", rate: 0.92, suffix: true },
  GBP: { symbol: "£", label: "United Kingdom (GBP £)", rate: 0.79 },
  BDT: { symbol: "৳", label: "Bangladesh (BDT ৳)", rate: 120 },
};

export function formatBudget(usdAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const converted = Math.round((usdAmount * cfg.rate) / 50) * 50;
  const formatted = converted.toLocaleString("en-US");
  return cfg.suffix ? `${formatted}${cfg.symbol}` : `${cfg.symbol}${formatted}`;
}

export type ServiceGroup = "acquisition" | "retention";

export interface MarketingCaseStudy {
  slug: string;
  refCode: string;
  modelCode: string; // PM1-PM4 (Paid & CRO), OG1-OG4 (Organic, Retention & Data)
  group: ServiceGroup;
  category: string;
  categoryTag: string;
  channelTag: string;
  title: string;
  shortTitle: string;
  client: string;
  sector: string;
  year: string;
  timelineWeeks: number;
  startingUsd: number;
  headlineMetric: string;
  summary: string;
  highlights: [string, string, string];
  visual: {
    modeLabel: string;
    primaryMetric: string;
    primaryMetricLabel: string;
    secondaryMetric: string;
    secondaryMetricLabel: string;
    chartBars: number[];
    gridCells: { code: string; value: string; note: string }[];
  };
  specs: {
    channels: string;
    strategy: string;
    creative: string;
    attribution: string;
    cadence: string;
    deliverables: string;
  };
  outcomeCards: { label: string; value: string; sub: string }[];
  focusSlides: {
    tab: string;
    heading: string;
    body: string;
    metric: string;
    logSnippet: string;
  }[];
}

export const PROJECTS: MarketingCaseStudy[] = [
  {
    slug: "solstice-meta-scaling-pm1",
    refCode: "DST-PM1",
    modelCode: "PM1",
    group: "acquisition",
    category: "Paid Social & Meta Ads",
    categoryTag: "META ADS",
    channelTag: "META · TIKTOK · CAPI",
    title: "Solstice Audio — Profitable Meta & Paid Social Scaling",
    shortTitle: "Solstice Paid Social",
    client: "Solstice Audio",
    sector: "DTC Consumer Hardware",
    year: "2026",
    timelineWeeks: 8,
    startingUsd: 3500,
    headlineMetric: "4.4x ROAS",
    summary:
      "Restructured a fragmented 42-ad-set Meta account into a disciplined creative testing architecture paired with server-side CAPI—scaling monthly spend from $28k to $115k at 4.4x blended ROAS.",
    highlights: [
      "Consolidated account structure around 3 high-signal campaigns",
      "Weekly creative testing sprints (24 hook/angle iterations/mo)",
      "Server-side Meta CAPI raising Event Match Quality to 9.2/10",
    ],
    visual: {
      modeLabel: "PAID SOCIAL SCALING · Q1",
      primaryMetric: "4.4x",
      primaryMetricLabel: "BLENDED ROAS",
      secondaryMetric: "$115k",
      secondaryMetricLabel: "MONTHLY AD SPEND",
      chartBars: [26, 34, 41, 52, 60, 69, 77, 86, 93, 98],
      gridCells: [
        { code: "EMQ", value: "9.2/10", note: "META CAPI" },
        { code: "CPA", value: "-29%", note: "NEW CUSTOMER" },
        { code: "HOOK", value: "41.8%", note: "3-SEC HOLD" },
      ],
    },
    specs: {
      channels: "Meta Ads (Instagram Reels, Feed, Advantage+ Shopping), TikTok Spark Ads",
      strategy: "Cost-cap scaling + isolated creative testing sandbox with strict 7-day MER guardrails",
      creative: "24 monthly modular ad variants: founder breakdowns, comparison statics & UGC demos",
      attribution: "Meta CAPI deduplicated purchase events + post-purchase survey + daily MER tracker",
      cadence: "Weekly creative launch every Tuesday, live Slack alerts, Monday contribution margin review",
      deliverables: "Account rebuild, creative matrix, testing SOP, live Looker MER dashboard",
    },
    outcomeCards: [
      { label: "TRACK", value: "PM1 Paid Social", sub: "Meta & TikTok" },
      { label: "RETURN", value: "4.4x ROAS", sub: "At 4.1x higher spend" },
      { label: "EFFICIENCY", value: "-29% nCAC", sub: "New customer cost" },
      { label: "SIGNAL", value: "9.2/10 EMQ", sub: "Server-side CAPI" },
      { label: "CREATIVE", value: "41.8% Hook", sub: "3-second thumb-stop" },
      { label: "OWNERSHIP", value: "100% Yours", sub: "Client-owned ad accounts" },
    ],
    focusSlides: [
      {
        tab: "Account Consolidation",
        heading: "Cut 42 overlapping ad sets down to 3 clean campaigns",
        body: "Audience fragmentation starved Meta's algorithm of conversion density. Consolidating budgets into one Advantage+ scaler and one structured creative test campaign exited learning in 48 hours.",
        metric: "-29% NEW CPA",
        logSnippet: "meta.campaigns: 42 → 3 | learning_phase: EXITED (46h)",
      },
      {
        tab: "Hook-Rate Engineering",
        heading: "Treated ad creative as measurable acquisition data",
        body: "Every video test isolated the first 3 seconds—pairing blunt product comparison hooks with clean typographic callouts that lifted thumb-stop rate from 22% to 41.8%.",
        metric: "41.8% HOOK RATE",
        logSnippet: "creative_batch_09: 4 winners graduated → $64k spend",
      },
      {
        tab: "Margin-First Bidding",
        heading: "Scaled on contribution margin, never platform vanity ROAS",
        body: "Tied daily bid caps directly to COGS, shipping, and new-customer revenue ratio (nMER) so scaling spend always expanded net profit.",
        metric: "4.4X BLENDED MER",
        logSnippet: "daily_mer: 4.42 | net_margin_after_ads: 34.1%",
      },
      {
        tab: "Signal Recovery",
        heading: "Fixed broken browser pixels with server-side CAPI",
        body: "Deduplicated first-party purchase payloads boosted Meta Event Match Quality from 6.1 to 9.2, stabilizing CPA during peak seasonal auctions.",
        metric: "9.2/10 EMQ",
        logSnippet: "capi.purchase_dedup: 99.6% | emq_score: 9.2",
      },
    ],
  },
  {
    slug: "kestrel-google-search-pm2",
    refCode: "DST-PM2",
    modelCode: "PM2",
    group: "acquisition",
    category: "Google Search & Shopping Ads",
    categoryTag: "GOOGLE ADS",
    channelTag: "SEARCH · PMAX · YOUTUBE",
    title: "Kestrel Logistics — High-Intent Google Search & Offline Conversion Engine",
    shortTitle: "Kestrel Google Ads",
    client: "Kestrel Logistics",
    sector: "B2B Supply Chain",
    year: "2026",
    timelineWeeks: 6,
    startingUsd: 3200,
    headlineMetric: "+48% SQLs",
    summary:
      "Eliminated 38% wasted broad-match spend, rebuilt corridor-specific exact-match Search campaigns, and piped HubSpot closed-won values back into Google Ads—lifting qualified SQLs by 48%.",
    highlights: [
      "Exact-match commercial intent architecture + 1,400 negative terms",
      "HubSpot Offline Conversion Import (OCI) bidding on real deal value",
      "Dedicated high-speed landing pages matched to every ad group",
    ],
    visual: {
      modeLabel: "GOOGLE SEARCH · OCI BIDDING",
      primaryMetric: "+48%",
      primaryMetricLabel: "QUALIFIED SQLS",
      secondaryMetric: "-36%",
      secondaryMetricLabel: "COST PER SQL",
      chartBars: [22, 30, 38, 46, 55, 64, 73, 82, 90, 97],
      gridCells: [
        { code: "QS", value: "9/10", note: "AVG QUALITY" },
        { code: "CTR", value: "8.4%", note: "NON-BRAND" },
        { code: "WASTE", value: "-38%", note: "SPEND SAVED" },
      ],
    },
    specs: {
      channels: "Google Search (Non-Brand + Competitor + Brand Defense), YouTube Retargeting",
      strategy: "Value-based bidding trained on qualified HubSpot SQL and Closed-Won deal stages",
      creative: "Dynamic corridor-matched RSA copy + sitelink proof extensions + custom quote LPs",
      attribution: "GCLID capture through multi-step forms into HubSpot → Google Ads OCI API",
      cadence: "Twice-weekly search term mining, bi-weekly ad copy split tests, monthly pipeline audit",
      deliverables: "Search account architecture, negative keyword library, OCI setup, CRM report",
    },
    outcomeCards: [
      { label: "TRACK", value: "PM2 Google Ads", sub: "Search & YouTube" },
      { label: "PIPELINE", value: "+48% SQLs", sub: "Sales-qualified demos" },
      { label: "COST", value: "-36% CPL", sub: "Lower cost per SQL" },
      { label: "EFFICIENCY", value: "38% Saved", sub: "Eliminated junk clicks" },
      { label: "RELEVANCE", value: "9/10 QS", sub: "Ad-to-page alignment" },
      { label: "TIMELINE", value: "6 Weeks", sub: "Audit to live scale" },
    ],
    focusSlides: [
      {
        tab: "Search Term Hygiene",
        heading: "Stopped paying for informational & job-seeker clicks",
        body: "Audited 12 months of query logs and blocked 1,400+ non-commercial search terms in week one, immediately freeing 38% of monthly budget for bottom-of-funnel buyers.",
        metric: "-38% WASTED SPEND",
        logSnippet: "negatives_applied: 1,428 | non_buyer_clicks: -91%",
      },
      {
        tab: "Offline Conversion Bidding",
        heading: "Trained Google's algorithm on closed deals, not cheap leads",
        body: "Automated GCLID sync from HubSpot told Google Ads which clicks turned into $50k+ freight contracts—shifting spend automatically toward high-LTV accounts.",
        metric: "+48% SQL VOLUME",
        logSnippet: "hubspot.stage='SQL' → google_ads.oci_upload (200 OK)",
      },
      {
        tab: "Message-Matched Landers",
        heading: "One tailored landing page per commercial corridor",
        body: "Aligned headline, transit calculator, and social proof to each search ad group, lifting Quality Score from 5/10 to 9/10 and slashing CPCs.",
        metric: "9/10 QUALITY SCORE",
        logSnippet: "ad_group: 'eu-cold-chain' → lp_cvr: 7.2% (+3.1pt)",
      },
      {
        tab: "Brand Defense",
        heading: "Protected branded searches without overpaying",
        body: "Isolated branded terms under strict manual CPC ceilings while defending high-margin competitor comparisons with factual breakdown pages.",
        metric: "-44% BRAND CPC",
        logSnippet: "brand_impression_share: 98.4% | avg_cpc: $0.42",
      },
    ],
  },
  {
    slug: "forma-cro-funnel-pm3",
    refCode: "DST-PM3",
    modelCode: "PM3",
    group: "acquisition",
    category: "CRO & Conversion Funnels",
    categoryTag: "CRO",
    channelTag: "A/B TESTING · FUNNELS",
    title: "Forma Retail — Full-Funnel CRO & AOV Optimization Sprint",
    shortTitle: "Forma CRO Program",
    client: "Forma Retail",
    sector: "E-Commerce",
    year: "2026",
    timelineWeeks: 6,
    startingUsd: 4200,
    headlineMetric: "+39% Rev/User",
    summary:
      "Diagnosed mobile PDP drop-offs using session recordings and checkout telemetry, then shipped 9 high-velocity A/B experiments—raising conversion rate by 31% and AOV by 18%.",
    highlights: [
      "Full quantitative & qualitative funnel teardown (GA4 + Clarity)",
      "9 statistically validated A/B tests across PDP, cart & offer tiers",
      "Tiered bundle & free-shipping progress bar lifting AOV +18%",
    ],
    visual: {
      modeLabel: "CRO EXPERIMENTATION · 9 TESTS",
      primaryMetric: "+39%",
      primaryMetricLabel: "REV PER SESSION",
      secondaryMetric: "+31%",
      secondaryMetricLabel: "CHECKOUT CVR",
      chartBars: [35, 40, 44, 52, 58, 65, 74, 81, 88, 95],
      gridCells: [
        { code: "WINS", value: "7 / 9", note: "95% CONF." },
        { code: "AOV", value: "+18%", note: "BUNDLE LIFT" },
        { code: "CART", value: "-24%", note: "ABANDONMENT" },
      ],
    },
    specs: {
      channels: "E-Commerce Product Pages, Paid Landing Pages, Cart Drawer & Checkout Funnel",
      strategy: "ICE-scored experimentation roadmap prioritized by revenue impact per traffic segment",
      creative: "Clarity-driven value hierarchy, comparison matrices, social proof placement & offer copy",
      attribution: "Server/edge split testing with zero flicker, GA4 purchase revenue & RPV primary KPI",
      cadence: "2 new A/B tests shipped every 14 days with documented hypothesis and post-test teardown",
      deliverables: "Funnel audit report, 9 coded experiments, winning UI rollouts, testing archive",
    },
    outcomeCards: [
      { label: "TRACK", value: "PM3 CRO", sub: "Funnel Optimization" },
      { label: "RPV", value: "+39% Lift", sub: "Revenue per visitor" },
      { label: "CONVERSION", value: "+31% CVR", sub: "Mobile & desktop" },
      { label: "BASKET", value: "+18% AOV", sub: "Smart cart cross-sell" },
      { label: "WIN RATE", value: "7 of 9", sub: "Stat-sig winners" },
      { label: "TIMELINE", value: "6 Weeks", sub: "Audit to rollout" },
    ],
    focusSlides: [
      {
        tab: "Drop-Off Diagnostics",
        heading: "Found 62% of mobile visitors never saw shipping clarity",
        body: "Heatmaps and scroll telemetry revealed hidden shipping thresholds and buried specs caused instant hesitation. Surfacing tax-inclusive delivery above the fold lifted add-to-cart by 19%.",
        metric: "+19% ADD-TO-CART",
        logSnippet: "exp_02: shipping_clarity_atf → +19.4% ATC (p=0.004)",
      },
      {
        tab: "Cart Drawer Merchandising",
        heading: "One-click complementary add-ons without pop-up spam",
        body: "Replaced disruptive modal upsells with a calm, inline accessory selector inside the slide-out cart, pushing average order value up 18%.",
        metric: "+18% AOV LIFT",
        logSnippet: "exp_05: inline_cart_bundle → AOV $294 → $347",
      },
      {
        tab: "Paid Traffic Offer Angle",
        heading: "Tailored landing hierarchy for cold vs. retargeting clicks",
        body: "Cold paid social visitors needed problem-solution framing before pricing; retargeting traffic converted faster with direct spec comparisons and warranty proof.",
        metric: "+31% COLD CVR",
        logSnippet: "exp_07: cold_social_lander → CVR 2.8% → 3.7%",
      },
      {
        tab: "Zero-Flicker Testing",
        heading: "Clean experiments without slowing down checkout",
        body: "Ran lightweight split tests that added less than 8ms to page paint while tracking net revenue per visitor across both new and returning buyers.",
        metric: "+39% REV/USER",
        logSnippet: "cumulative_lift: +$48,200/mo incremental net revenue",
      },
    ],
  },
  {
    slug: "veridian-seo-engine-og1",
    refCode: "DST-OG1",
    modelCode: "OG1",
    group: "retention",
    category: "Technical SEO & Organic Growth",
    categoryTag: "SEO",
    channelTag: "TECHNICAL SEO · CONTENT",
    title: "Veridian Health — Commercial SEO & Programmatic Search Scale",
    shortTitle: "Veridian Organic SEO",
    client: "Veridian Diagnostics",
    sector: "HealthTech",
    year: "2026",
    timelineWeeks: 12,
    startingUsd: 3800,
    headlineMetric: "3.4x Organic",
    summary:
      "Fixed crawl bloat across 14,000 URLs, built bottom-of-funnel commercial landing clusters, and deployed validated schema markup—growing non-brand organic bookings 3.4x in 5 months.",
    highlights: [
      "Full technical crawl cleanup, canonical hygiene & internal link graph",
      "Bottom-of-funnel commercial content strategy targeting buyer intent",
      "Automated JSON-LD schema & 180+ page-one commercial rankings",
    ],
    visual: {
      modeLabel: "ORGANIC ACQUISITION · 5M",
      primaryMetric: "3.4x",
      primaryMetricLabel: "NON-BRAND LEADS",
      secondaryMetric: "184",
      secondaryMetricLabel: "TOP-3 KEYWORDS",
      chartBars: [18, 23, 30, 39, 48, 59, 70, 81, 91, 99],
      gridCells: [
        { code: "CTR", value: "4.9%", note: "SERP RICH" },
        { code: "HUBS", value: "420", note: "INDEXED" },
        { code: "CAC", value: "$0", note: "MARGINAL" },
      ],
    },
    specs: {
      channels: "Google Organic Search, Local Map Pack, AI Overviews & High-Intent Comparison SERPs",
      strategy: "Commercial-first keyword architecture (BOFU comparison, location & solution hubs first)",
      creative: "Expert-reviewed SEO content briefs, original comparison tables, structured FAQ blocks",
      attribution: "GSC API query-to-page telemetry tied to organic booking & revenue conversions in GA4",
      cadence: "Monthly technical health audit, 8–12 commercial pages/mo, digital PR authority links",
      deliverables: "Technical SEO blueprint, keyword-to-revenue map, schema suite, live rank board",
    },
    outcomeCards: [
      { label: "TRACK", value: "OG1 SEO", sub: "Technical & Commercial" },
      { label: "GROWTH", value: "3.4x Leads", sub: "Non-brand organic" },
      { label: "RANKINGS", value: "184 Top-3", sub: "High-intent keywords" },
      { label: "SERP CTR", value: "4.9% Avg", sub: "Up from 2.1%" },
      { label: "CRAWL", value: "-68% Waste", sub: "Clean indexation" },
      { label: "PAYBACK", value: "Compounding", sub: "Zero media tax" },
    ],
    focusSlides: [
      {
        tab: "Crawl & Index Cleanup",
        heading: "Pruned 9,400 thin URLs diluting domain authority",
        body: "Consolidated duplicate parameter URLs and fixed broken canonicals so search engines focus crawl equity directly on commercial booking pages.",
        metric: "-68% CRAWL WASTE",
        logSnippet: "gsc.indexed_valid: 420 clean hubs | excluded_bloat: 0",
      },
      {
        tab: "Buyer-Intent Clusters",
        heading: "Skipped fluff blogs—built pages buyers actually search",
        body: "Prioritized comparison pages, pricing guides, and city-level treatment hubs that convert at 5.4% instead of chasing low-intent top-of-funnel traffic.",
        metric: "5.4% ORGANIC CVR",
        logSnippet: "bofu_cluster_bookings: 1,240/mo (+240% YoY)",
      },
      {
        tab: "Rich Schema & CTR",
        heading: "Engineered SERP listings to stand out visually",
        body: "Deployed validated FAQ, Review, and Organization JSON-LD alongside sharper title formulas, doubling organic click-through rate.",
        metric: "4.9% SERP CTR",
        logSnippet: "schema_validator: 0 errors | avg_ctr: 2.1% → 4.9%",
      },
      {
        tab: "Authority Acquisition",
        heading: "Earned editorial links via original data studies",
        body: "Published quarterly industry benchmark reports picked up by 34 high-authority publications—lifting domain trust safely with zero spam.",
        metric: "+34 DR70+ LINKS",
        logSnippet: "referring_domains_quality: +34 editorial placements",
      },
    ],
  },
  {
    slug: "nordkapp-b2b-demand-pm4",
    refCode: "DST-PM4",
    modelCode: "PM4",
    group: "acquisition",
    category: "B2B LinkedIn & Demand Gen",
    categoryTag: "B2B ABM",
    channelTag: "LINKEDIN · ABM · HUBSPOT",
    title: "Nordkapp Financial — B2B LinkedIn ABM & Pipeline Acceleration",
    shortTitle: "Nordkapp B2B Demand",
    client: "Nordkapp Financial",
    sector: "B2B FinTech SaaS",
    year: "2026",
    timelineWeeks: 8,
    startingUsd: 4000,
    headlineMetric: "3.8x Pipeline",
    summary:
      "Built an account-based LinkedIn & retargeting demand program targeting 1,200 European CFOs and treasurers—generating $2.4M in qualified pipeline at a 3.8x pipeline-to-spend return.",
    highlights: [
      "Named-account ABM audience synced directly from HubSpot",
      "Thought-leader executive ads + ungated interactive ROI tools",
      "Multi-touch influence reporting tied to Salesforce/HubSpot deals",
    ],
    visual: {
      modeLabel: "B2B ABM PIPELINE · EMEA",
      primaryMetric: "$2.4M",
      primaryMetricLabel: "QUALIFIED PIPELINE",
      secondaryMetric: "3.8x",
      secondaryMetricLabel: "PIPELINE / SPEND",
      chartBars: [20, 28, 36, 48, 56, 68, 76, 84, 92, 97],
      gridCells: [
        { code: "ACCTS", value: "1,200", note: "TARGET CFOs" },
        { code: "ENGAGE", value: "64%", note: "IN-MARKET" },
        { code: "CYCLE", value: "-19%", note: "FASTER CLOSE" },
      ],
    },
    specs: {
      channels: "LinkedIn Thought Leader Ads, Document Ads, Conversation Ads + Meta/Google Retargeting",
      strategy: "3-tier ABM funnel: ungated problem education → interactive benchmark → direct CFO demo",
      creative: "Executive POV carousels, 60-second product walkthroughs, CFO benchmark PDFs",
      attribution: "Self-reported attribution + HubSpot company-level ad engagement scoring",
      cadence: "Bi-weekly account penetration review with sales team + monthly creative refresh",
      deliverables: "ABM target list sync, 18 LinkedIn ad assets, HubSpot lead-scoring & SLA playbook",
    },
    outcomeCards: [
      { label: "TRACK", value: "PM4 B2B ABM", sub: "LinkedIn & Demand" },
      { label: "PIPELINE", value: "$2.4M Added", sub: "Qualified enterprise" },
      { label: "RETURN", value: "3.8x Ratio", sub: "Pipeline to ad spend" },
      { label: "REACH", value: "64% Accts", sub: "Engaged target CFOs" },
      { label: "VELOCITY", value: "-19% Cycle", sub: "Pre-educated buyers" },
      { label: "ALIGNMENT", value: "100% CRM", sub: "Sales-synced scoring" },
    ],
    focusSlides: [
      {
        tab: "Named-Account Precision",
        heading: "Zero budget wasted outside the ideal customer list",
        body: "Synced 1,200 vetted EMEA finance teams directly from HubSpot into LinkedIn Matched Audiences, layered strictly by CFO, VP Finance, and Head of Treasury titles.",
        metric: "94% ICP FIT",
        logSnippet: "abm_matched_accounts: 1,200 | icp_lead_fit: 94.2%",
      },
      {
        tab: "Thought-Leader Creative",
        heading: "Real founder voices beat corporate brand banners 4-to-1",
        body: "Promoted candid treasury math breakdowns directly from the founder's LinkedIn profile, cutting cost per engaged target account by 58%.",
        metric: "-58% COST/ENGAGE",
        logSnippet: "format: thought_leader_ad | ctr: 2.9% vs 0.6% bench",
      },
      {
        tab: "Sales Alert Loop",
        heading: "Outbound reps call only when accounts show buying intent",
        body: "When 3+ stakeholders from a target company visited the pricing page, automated Slack alerts triggered warm personalized follow-ups.",
        metric: "+62% REPLY RATE",
        logSnippet: "intent_trigger: 3_stakeholders → sdr_alert (booked)",
      },
      {
        tab: "Deal-Cycle Acceleration",
        heading: "Retargeting open opportunities with security & ROI proof",
        body: "Served quiet case-study ads exclusively to accounts in active sales stages, trimming average enterprise close time by 19%.",
        metric: "-19% SALES CYCLE",
        logSnippet: "stage_retargeting: open_opps → win_rate +11pt",
      },
    ],
  },
  {
    slug: "atelier-klaviyo-retention-og2",
    refCode: "DST-OG2",
    modelCode: "OG2",
    group: "retention",
    category: "Email, SMS & Retention (Klaviyo)",
    categoryTag: "RETENTION",
    channelTag: "KLAVIYO · EMAIL · SMS",
    title: "Atelier Objects — Klaviyo Lifecycle Flows & Retention Revenue Engine",
    shortTitle: "Atelier Retention",
    client: "Atelier Objects",
    sector: "DTC Lifestyle",
    year: "2026",
    timelineWeeks: 5,
    startingUsd: 3000,
    headlineMetric: "38% Email Rev",
    summary:
      "Rebuilt 8 automated Klaviyo revenue flows, fixed inbox deliverability, and launched editorial monochrome campaign calendars—lifting email & SMS share of total store revenue from 14% to 38%.",
    highlights: [
      "8 automated flows: Welcome, Browse, Cart, Post-Purchase & Winback",
      "DMARC/DKIM deliverability repair raising open rates to 54%",
      "Clean, editorial email templates built for mobile legibility",
    ],
    visual: {
      modeLabel: "LIFECYCLE RETENTION · KLAVIYO",
      primaryMetric: "38%",
      primaryMetricLabel: "OWNED REV SHARE",
      secondaryMetric: "54.2%",
      secondaryMetricLabel: "AVG OPEN RATE",
      chartBars: [25, 31, 38, 49, 58, 67, 74, 83, 90, 96],
      gridCells: [
        { code: "FLOWS", value: "8 LIVE", note: "AUTOMATED" },
        { code: "RPR", value: "$3.40", note: "PER RECIPIENT" },
        { code: "REPEAT", value: "+42%", note: "90-DAY LTV" },
      ],
    },
    specs: {
      channels: "Klaviyo Email, Klaviyo / Attentive SMS, On-Site Zero-Party Lead Capture Popups",
      strategy: "Behavioral segmentation by purchase frequency, AOV tier, and 30/60/90-day engagement",
      creative: "Fast-loading editorial layouts + plain-text founder notes that land in Primary inbox",
      attribution: "Strict 5-day click-only Klaviyo attribution window (zero inflated open-only claims)",
      cadence: "2–3 segmented campaigns/week + monthly flow split tests on subject lines & timing",
      deliverables: "8 live automated flows, popup A/B system, 12 modular templates, deliverability SOP",
    },
    outcomeCards: [
      { label: "TRACK", value: "OG2 Retention", sub: "Email & SMS" },
      { label: "REVENUE", value: "38% Share", sub: "Up from 14%" },
      { label: "INBOX", value: "54.2% Open", sub: "Primary tab placement" },
      { label: "LTV", value: "+42% Repeat", sub: "90-day reorder rate" },
      { label: "CAPTURE", value: "9.4% Popup", sub: "List growth rate" },
      { label: "TIMELINE", value: "5 Weeks", sub: "Full lifecycle build" },
    ],
    focusSlides: [
      {
        tab: "Deliverability First",
        heading: "Moved out of Gmail Promotions into the Primary tab",
        body: "Configured custom sending domains, DMARC/DKIM alignment, and sunsetted unengaged profiles—jumping unique open rates from 26% to 54.2% in 21 days.",
        metric: "54.2% OPEN RATE",
        logSnippet: "deliverability: 99.4% | spam_complaints: 0.01%",
      },
      {
        tab: "8 Automated Revenue Flows",
        heading: "24/7 conversion recovery without constant discounting",
        body: "Split abandoned checkout sequences by cart value and first-time vs. returning buyer so VIP customers receive concierge guidance instead of margin-killing coupons.",
        metric: "22% FLOW REVENUE",
        logSnippet: "abandoned_checkout_recovery: 14.8% (+6.4pt)",
      },
      {
        tab: "Zero-Party Capture",
        heading: "Doubled email & SMS signup rate cleanly",
        body: "Replaced intrusive instant popups with a subtle two-step preference capture triggered on intent, converting 9.4% of first-time visitors.",
        metric: "9.4% OPT-IN RATE",
        logSnippet: "popup_cvr: 4.1% → 9.4% | sms_attach: 68%",
      },
      {
        tab: "Editorial Campaigns",
        heading: "Emails subscribers actually look forward to opening",
        body: "Paired restrained monochrome typography with concise product stories and plain-text founder drops, driving $3.40 revenue per recipient.",
        metric: "$3.40 REV/RECIP",
        logSnippet: "click_only_attribution: $84,600/mo owned revenue",
      },
    ],
  },
  {
    slug: "monolith-creative-studio-og3",
    refCode: "DST-OG3",
    modelCode: "OG3",
    group: "retention",
    category: "Paid Creative & Content Studio",
    categoryTag: "CREATIVE",
    channelTag: "UGC · STATICS · MOTION",
    title: "Monolith Gear — High-Velocity Paid Creative & Hook Testing System",
    shortTitle: "Monolith Ad Creative",
    client: "Monolith Gear",
    sector: "Consumer & Pro Gear",
    year: "2026",
    timelineWeeks: 4,
    startingUsd: 3400,
    headlineMetric: "2.6x Ad CTR",
    summary:
      "Replaced stale agency banners with a weekly performance creative pipeline—combining Swiss-clean static comparison ads, scripted UGC demos, and systematic hook testing to 2.6x ad CTR.",
    highlights: [
      "Data-backed creative briefs written from customer review mining",
      "Modular video hooks + crisp high-contrast static comparison ads",
      "Weekly winner iteration loop eliminating ad fatigue permanently",
    ],
    visual: {
      modeLabel: "PERFORMANCE CREATIVE · SPRINT",
      primaryMetric: "2.6x",
      primaryMetricLabel: "OUTBOUND AD CTR",
      secondaryMetric: "-34%",
      secondaryMetricLabel: "COST PER CLICK",
      chartBars: [30, 38, 45, 54, 63, 71, 78, 85, 92, 97],
      gridCells: [
        { code: "ASSETS", value: "32/MO", note: "MODULAR" },
        { code: "HOLD", value: "28.4%", note: "15S WATCH" },
        { code: "FATIGUE", value: "0 WKS", note: "FRESH LOOP" },
      ],
    },
    specs: {
      channels: "Meta Reels & Stories, TikTok Ads, YouTube Shorts, Display Retargeting",
      strategy: "Mine real buyer objections from reviews & support tickets to script direct-response angles",
      creative: "16 static direct-response concepts + 16 modular short-form video cuts per month",
      attribution: "Creative-level Motion / Looker scoring on Hook Rate, Hold Rate, CTR & ROAS",
      cadence: "Weekly creative review + 8 fresh net-new concepts delivered every Friday",
      deliverables: "Customer objection matrix, scripted UGC briefs, edited ad packs, performance scorecard",
    },
    outcomeCards: [
      { label: "TRACK", value: "OG3 Creative", sub: "Performance Studio" },
      { label: "CLICKS", value: "2.6x CTR", sub: "Across Meta & TikTok" },
      { label: "COST", value: "-34% CPC", sub: "Higher relevance" },
      { label: "RETENTION", value: "28.4% Hold", sub: "15-sec video watch" },
      { label: "OUTPUT", value: "32 Ads/Mo", sub: "Iterative winners" },
      { label: "TIMELINE", value: "4 Weeks", sub: "Sprint turnaround" },
    ],
    focusSlides: [
      {
        tab: "Review-Mined Angles",
        heading: "Wrote ad hooks straight from 5-star customer language",
        body: "Analyzed 1,800 customer reviews and support tickets to uncover the exact durability fears buyers had—turning real objections into top-performing ad scripts.",
        metric: "2.6X OUTBOUND CTR",
        logSnippet: "angle_04 ('built_vs_plastic') → CTR 3.4% | ROAS 4.8x",
      },
      {
        tab: "Swiss Static Ads",
        heading: "Clean comparison statics outperformed glossy shoots",
        body: "High-contrast monochrome spec tables and honest 'Us vs. Alternatives' cards cut through crowded social feeds and scaled profitably for 14 consecutive weeks.",
        metric: "-34% COST/CLICK",
        logSnippet: "static_comparison_v2 → $42k spend at 4.1x ROAS",
      },
      {
        tab: "Modular Video Cuts",
        heading: "1 shoot, 12 testable hook-and-CTA combinations",
        body: "Engineered every UGC shoot with 3 distinct opening hooks and 2 closing offers so winning bodies get multiplied rapidly without reshooting.",
        metric: "28.4% HOLD RATE",
        logSnippet: "hook_b + body_a + cta_direct → winner (98% conf)",
      },
      {
        tab: "Creative Analytics Loop",
        heading: "Every next brief is guided by hard retention data",
        body: "Weekly frame-by-frame drop-off charts show exactly where viewers swipe away so each sprint gets sharper than the last.",
        metric: "32 ASSETS / MO",
        logSnippet: "creative_win_rate: 12% → 31% in 60 days",
      },
    ],
  },
  {
    slug: "meridian-tracking-attribution-og4",
    refCode: "DST-OG4",
    modelCode: "OG4",
    group: "retention",
    category: "GA4, Server Tracking & Attribution",
    categoryTag: "ANALYTICS",
    channelTag: "SERVER GTM · GA4 · MER",
    title: "Meridian SaaS — First-Party Server-Side Tracking & Attribution Stack",
    shortTitle: "Meridian Attribution",
    client: "Meridian SaaS",
    sector: "B2B SaaS & DTC",
    year: "2026",
    timelineWeeks: 3,
    startingUsd: 2800,
    headlineMetric: "99.2% Signal",
    summary:
      "Replaced broken client-side pixels with a first-party Server GTM pipeline unifying GA4, Meta CAPI, Google Enhanced Conversions, and Stripe revenue—recovering 28% lost attribution signal.",
    highlights: [
      "First-party Server GTM container on custom subdomain",
      "Unified GA4 + Meta CAPI + Google Ads + Stripe MRR matching",
      "Consent Mode v2 compliant with zero client page-speed penalty",
    ],
    visual: {
      modeLabel: "FIRST-PARTY ATTRIBUTION · LIVE",
      primaryMetric: "99.2%",
      primaryMetricLabel: "REVENUE MATCH",
      secondaryMetric: "+28%",
      secondaryMetricLabel: "RECOVERED SIGNAL",
      chartBars: [64, 70, 74, 80, 84, 89, 93, 96, 98, 99],
      gridCells: [
        { code: "PIXELS", value: "-9 JS", note: "REMOVED" },
        { code: "MATCH", value: "99.2%", note: "VS STRIPE" },
        { code: "GDPR", value: "PASS", note: "CONSENT V2" },
      ],
    },
    specs: {
      channels: "Server-Side Google Tag Manager, GA4, Meta CAPI, Google Ads Enhanced Conversions, BigQuery",
      strategy: "Single source of truth tying every marketing channel to verified net revenue & LTV:CAC",
      creative: "Executive monochrome Looker Studio dashboard tracking daily MER, nCAC, ROAS & Payback",
      attribution: "Server-side deduplication + UTM/click-ID persistence across checkout & CRM webhooks",
      cadence: "Automated Slack tracking health alerts + quarterly attribution calibration",
      deliverables: "Tracking taxonomy doc, Server GTM deploy, CAPI/OCI setup, executive MER dashboard",
    },
    outcomeCards: [
      { label: "TRACK", value: "OG4 Analytics", sub: "Tracking & Data" },
      { label: "ACCURACY", value: "99.2% Match", sub: "Vs Stripe ledger" },
      { label: "SIGNAL", value: "+28% Events", sub: "Recovered server-side" },
      { label: "SPEED", value: "-9 Scripts", sub: "Faster ad landing" },
      { label: "PRIVACY", value: "Consent v2", sub: "GDPR compliant" },
      { label: "TIMELINE", value: "3 Weeks", sub: "Audit to live board" },
    ],
    focusSlides: [
      {
        tab: "First-Party Server GTM",
        heading: "Stopped iOS & ad-blockers from blinding your ad accounts",
        body: "Routed tracking through a first-party subdomain container, recovering 28% of previously invisible conversions so Meta and Google optimize on real buyers.",
        metric: "+28% SIGNAL GAIN",
        logSnippet: "POST https://t.meridian.io/collect → 204 (11ms)",
      },
      {
        tab: "Revenue Reconciliation",
        heading: "99.2% match between marketing reports and Stripe",
        body: "Eliminated double-counted conversions and platform over-reporting by syncing actual Stripe invoices and refunds directly into BigQuery.",
        metric: "99.2% ACCURACY",
        logSnippet: "stripe.invoice.paid → attributed_channel (matched)",
      },
      {
        tab: "Zero Page-Speed Tax",
        heading: "Stripped 9 heavy browser pixels slowing down mobile ads",
        body: "Consolidating tracking server-side cut 1.1 seconds off mobile landing page load times—improving conversion rate before changing a single headline.",
        metric: "-1.1S MOBILE LOAD",
        logSnippet: "client_pixels: 9 → 1 lightweight collector (3.8kb)",
      },
      {
        tab: "Founder MER Dashboard",
        heading: "8 numbers that run the business, zero dashboard clutter",
        body: "Replaced 60 vanity metrics with one clean daily ledger: Blended MER, New-Customer CAC, Channel ROAS, Payback Period, and Owned Email Share.",
        metric: "1 SOURCE OF TRUTH",
        logSnippet: "blended_mer: 4.1x | cac_payback: 2.8 months",
      },
    ],
  },
];

export const STUDIO_FAQS = [
  {
    q: "What makes Digitize Studio different from a traditional marketing agency?",
    a: "Most agencies hand your account to junior buyers and report vanity clicks. At Digitize Studio, senior media buyers, CRO strategists, and analytics specialists work directly on your accounts—measuring every decision against net revenue, nCAC, and blended MER.",
  },
  {
    q: "Which digital marketing channels do you manage?",
    a: "We run Meta Ads, Google Search/Shopping/YouTube, LinkedIn B2B ABM, Technical & Commercial SEO, Klaviyo Email & SMS retention, Conversion Rate Optimization (A/B testing & landing pages), Paid Creative production, and Server-Side Tracking (GTM/GA4/CAPI).",
  },
  {
    q: "Do we keep full ownership of our ad accounts, pixels, and data?",
    a: "100% always. Every campaign, creative asset, Klaviyo flow, Server GTM container, and Looker dashboard is built inside your own accounts with zero lock-in.",
  },
  {
    q: "How does pricing work—retainers or fixed sprints?",
    a: "Both. Fixed Sprints (3–6 weeks, $2,800–$4,200 one-time) solve focused bottlenecks like Server GTM tracking, Klaviyo lifecycle setup, or a CRO/SEO foundation. Monthly Growth Retainers ($3,500–$7,500/mo, 30-day rolling notice, zero annual lock-in) cover ongoing Meta/Google/LinkedIn media buying, weekly creative testing, and Monday MER reporting.",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  credential: string;
  bio: string;
  image: string;
  linkedin: string;
}

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: "Tariq Hasan",
    role: "Founder & Head of Paid Acquisition",
    credential: "$28M+ AD SPEND MANAGED",
    bio: "10+ years scaling DTC and B2B brands across Meta, Google Search, and YouTube. Personally oversees account consolidation, cost-cap strategy, and weekly MER guardrails.",
    image: "/images/team-tariq.jpg",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Farhana Chowdhury",
    role: "Director of CRO & Lifecycle Retention",
    credential: "180+ WINNING A/B TESTS",
    bio: "Led conversion programs and Klaviyo retention systems generating $42M+ in attributed email, SMS, and checkout lift for North American and European e-commerce brands.",
    image: "/images/team-farhana.jpg",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Nabil Karim",
    role: "Lead Analytics & Attribution Engineer",
    credential: "110+ SERVER GTM DEPLOYMENTS",
    bio: "Specializes in first-party Server GTM, Meta CAPI deduplication, Google Offline Conversion Imports, and BigQuery revenue reconciliation tied directly to Stripe and Shopify.",
    image: "/images/team-nabil.jpg",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Rafiul Islam",
    role: "Technical SEO & Search Architecture Lead",
    credential: "4.1M+ ORGANIC VISITS BUILT",
    bio: "Builds bottom-of-funnel commercial search hubs, crawl-hygiene architectures, and schema frameworks that turn non-brand Google searches into predictable pipeline.",
    image: "/images/team-rafiul.jpg",
    linkedin: "https://linkedin.com",
  },
];

export const CLIENT_QUOTES = [
  {
    company: "SOLSTICE AUDIO",
    author: "Daniel Park, Co-Founder",
    metric: "4.4X BLENDED ROAS",
    quote:
      "Digitize Studio cleaned up 42 messy Meta ad sets, fixed our server-side tracking, and scaled our spend 4x from $28k to $115k/month without losing margin.",
  },
  {
    company: "KESTREL LOGISTICS",
    author: "Nadia Rahman, Head of Growth",
    metric: "+48% QUALIFIED SQLS",
    quote:
      "Connecting HubSpot deal values straight into Google Ads bidding stopped our junk lead problem overnight. Qualified B2B demos jumped 48% while cost per SQL dropped 36%.",
  },
  {
    company: "ATELIER OBJECTS",
    author: "Marco Bellini, Managing Director",
    metric: "38% OWNED REVENUE",
    quote:
      "Repairing our deliverability and rebuilding 8 Klaviyo flows turned email and SMS from an afterthought (14%) into 38% of our monthly store revenue.",
  },
];
