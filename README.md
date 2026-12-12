# Digitize Studio — Performance Digital Marketing & Growth Platform

Minimalist, Swiss-industrial web presence for **Digitize Studio**—a performance digital marketing and growth agency specializing in Meta & Google Ads scaling, CRO funnels, commercial SEO, Klaviyo lifecycle retention, and first-party server-side attribution.

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Nodemailer (Gmail SMTP)**, designed to run 100% fluid edge-to-edge across all viewports.

---

## Key Features & Architecture

- **100% Fluid Edge-to-Edge Layout:** Unconstrained full-viewport grid (`24px` outer gutters) with a solid `#F6F6F6` canvas, `#000000` ink, `#FFFFFF` cards, hairline dividers, and a single `#AFFF00` live-availability pulse.
- **Typography & Micro-Interactions:** `Helvetica Neue` (`400` / `700`) paired with `JetBrains Mono` (`font-feature-settings: "zero" 1`) and `19px → 11px` shrinking-dot button interactions.
- **Hero Live Dashboard Proof:** Interactive 3-tab anonymized production console (`Meta Ads ROAS & Scale`, `Server GTM & Attribution`, `Klaviyo Lifecycle Flows`).
- **Social Proof & Leadership:** Grayscale SVG client logo slider/grid toggle (`8` partner brands), `4` official platform partner badges, and `4` senior leadership profiles with verified credentials.
- **Interactive ROI / MER Calculator:** Real-time monthly & annual revenue lift modeler with multi-currency support (`USD $`, `EUR €`, `GBP £`, `BDT ৳`).
- **3-Step Growth Audit Funnel + Booking:** Multi-step scoping drawer (`URL + Spend` → `Bottleneck + Contact` → `20-Min Call Slot Picker`) wired directly to Gmail SMTP.
- **Direct Gmail SMTP Backend (`/api/contact`):** Sends formatted HTML + plain-text briefs with `Reply-To` set to the client's email so you can reply straight from Gmail.

---

## Pages & Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Main agency landing page, live dashboard proof, client logos, campaign ledger + sticky dossier, ROI calculator, two-pillar services, leadership, process, blog preview, and Sprint vs. Retainer FAQ |
| `/work` | Full-width Case Studies Archive (`8` campaigns) with discipline filters, sorting, and `Grid` / `Ledger` view toggle |
| `/work/[slug]` | Case study monograph with interactive telemetry tabs (`Performance`, `Funnel Blueprint SVG`, `Channel Logs`) and downloadable `.txt` playbook |
| `/blog` | Growth Journal with category filters (`Paid Media`, `Attribution`, `Retention`, `SEO`, `CRO`), search, and dispatch signup |
| `/blog/[slug]` | Long-form field notes (`6` essays) linked to production case studies |
| `/contact` | Multi-channel scoping form + direct studio channels + 24-hour teardown workflow |
| `/legal/privacy` | Privacy Policy & first-party data standard |
| `/legal/terms` | Terms of Service & 100% client account ownership |
| `/legal/security` | Data Security, PII hashing & Mutual NDA Policy |
| `/api/contact` | `POST` endpoint sending inquiries & audit bookings via Nodemailer Gmail SMTP |

---

## Local Development

```bash
npm install
cp .env.example .env.local
# Fill in your Gmail address and 16-digit Google App Password in .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploying to Vercel

1. Import the `DigitizeStudio` repository in [Vercel](https://vercel.com/new).
2. In **Project Settings → Environment Variables**, add the following 5 variables (matching `.env.example`):
   - `SMTP_HOST` = `smtp.gmail.com`
   - `SMTP_PORT` = `465`
   - `SMTP_USER` = your Gmail address
   - `SMTP_PASS` = your 16-digit Google App Password
   - `CONTACT_TO_EMAIL` = inbox where leads should arrive
3. Click **Deploy**—all `25` static/dynamic Next.js routes build out of the box (`npm run build`).
