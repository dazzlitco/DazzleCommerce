import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Zid Agency | Store Management & Growth in Saudi Arabia | Dazzle Commerce",
  description: "Zid agency for Saudi store management, marketing, SEO, PPC, CRO and retention. Zid Pay, Zid Ship and Arabic-first storefronts run end to end by one team.",
  alternates: { canonical: "https://dazzlecommerce.com/zid-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zid-agency/",
    siteName: "Dazzle Commerce",
    title: "Zid Agency | Store Management & Growth in Saudi Arabia | Dazzle Commerce",
    description: "Zid agency for Saudi store management, marketing, SEO, PPC, CRO and retention. Zid Pay, Zid Ship and Arabic-first storefronts run end to end by one team.",
    modifiedTime: "2026-12-15T23:14:13-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zid Agency | Store Management & Growth in Saudi Arabia | Dazzle Commerce",
    description: "Zid agency for Saudi store management, marketing, SEO, PPC, CRO and retention. Zid Pay, Zid Ship and Arabic-first storefronts run end to end by one team.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Zid actually cost?",
    "a": "Plans are simple: Starter is free, Rise is SAR 99 a month or SAR 990 a year, Growth is SAR 299 a month or SAR 2,990 a year, and Professional is quoted for larger operations — all before 15% VAT. Zid takes no commission on sales. The real costs sit around the plan: Zid Pay fees per order (mada from 1% + SAR 1), Tabby and Tamara fees under your own agreements, apps, and shipping. We will model the full stack for your order volume."
  },
  {
    "q": "Can I sell on the free Starter plan?",
    "a": "You can open the store with unlimited products, but Starter takes bank transfer and cash on delivery only — no mada, no Apple Pay — and has no custom domain. Rise is the real starting point for any store that wants to sell seriously."
  },
  {
    "q": "What is Zid Pay, and when do we get paid?",
    "a": "Zid Pay is Zid's built-in gateway: mada, Visa, Mastercard, Apple Pay and STC Pay switched on from the dashboard, with published per-transaction rates and no setup or monthly gateway fee. Payouts land every two to three days once the balance clears the minimum. We set it up, test it and reconcile payouts against orders monthly."
  },
  {
    "q": "Should we choose Zid or Salla?",
    "a": "Both are strong Saudi platforms with near-identical headline pricing. Zid counters Salla's larger app ecosystem with published payment rates, Zid Ship, marketplace connectors and a strong API for ERP and POS links. The right answer depends on your catalog, channels and team — we run both, so the recommendation is based on your store, not our preference."
  },
  {
    "q": "Can you migrate us to or from Zid?",
    "a": "Both directions, regularly — from Salla, Shopify, WooCommerce or Instagram-only selling, and off Zid when a store outgrows it. Migrations are scoped as projects with URL mapping, redirects, data integrity and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Do you write Arabic content, or just translate?",
    "a": "We write Arabic first for Saudi shoppers, then English to match — product pages, categories, campaigns and lifecycle messages. Machine-translated stores are one of the most common conversion problems we inherit."
  },
  {
    "q": "Who owns the store and the accounts?",
    "a": "You do, always. The Zid store, domain, ad accounts, payment agreements and email platform. We work under our own logins. If the relationship ends, we remove our access and everything stays with you, documented."
  },
  {
    "q": "Can you connect Zid to our ERP or POS?",
    "a": "Yes — Zid's open API and webhooks are one of its strengths. We scope inventory, orders and accounting integrations properly, including the Zid Cashier point-of-sale side for retailers with physical branches."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-credit-card",
    "value": "1% + SAR 1",
    "label": "Zid Pay mada fee"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "-18%",
    "label": "Shipping cost"
  },
  {
    "icon": "fa-solid fa-seedling",
    "value": "+47%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "value": "+33%",
    "label": "Repeat rate"
  }
];

const heroChecks = [
  "Zid Pay, Zid Ship and marketplace connectors configured, tested and reconciled",
  "Arabic and English storefronts kept in step, not translated as an afterthought",
  "Reporting on revenue, contribution margin and repeat rate — payouts included"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Still on the free plan",
    "body": "Starter takes bank transfer and COD only, so the store looks open while mada and Apple Pay shoppers bounce at checkout."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "BNPL never activated",
    "body": "Tabby and Tamara left unconfigured, so higher baskets convert at half the rate they should."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Shipping left on defaults",
    "body": "Zid Ship rates, zones and COD settings never tuned, so delivery is slower and dearer than it needs to be."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Arabic that reads translated",
    "body": "An English store run through machine translation, with right-to-left layouts nobody checked on a real phone."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "A catalog that fights back",
    "body": "Products added one by one with inconsistent names and categories, so search, filters and marketplace feeds all misbehave."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplaces unconnected",
    "body": "Amazon.sa, Mazeed and other connectors available in Zid but never switched on, so one catalog sells in one place only."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible on Google",
    "body": "Default titles, thin Arabic category copy and no structured data, while competitors take the Arabic search demand."
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Ads without tracking",
    "body": "Snapchat, TikTok and Meta spend running on platform-reported numbers that never reconcile with Zid orders or payouts."
  },
  {
    "icon": "fa-solid fa-palette",
    "title": "A theme left on default",
    "body": "Stock sections and demo content still in place, so the store looks like every other Zid store in the category."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "VAT and invoicing gaps",
    "body": "Tax settings and ZATCA invoicing — which start on the Growth plan — set up late, then unpicked by the accountant."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong first orders from ads, no WhatsApp or email lifecycle behind them, so every order costs full price to win."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A freelancer for the theme, an ads buyer for Snapchat, nobody owning the number when sales dip."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string; img: string; alt: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Zid Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and operational management on a documented weekly rhythm.",
    "img": "/images/dub-channel-market.webp",
    "alt": "Warehouse worker organising marketplace stock on shelves"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Zid Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, Snapchat, TikTok, Meta, WhatsApp and email — where Saudi demand actually sits.",
    "img": "/images/dub-commerce-calendar.webp",
    "alt": "Shopping bags with sale tags during a peak retail period"
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Zid SEO",
    "href": "/ecommerce-seo/",
    "body": "Arabic and English technical, category, product and content optimization for Saudi search demand.",
    "img": "/images/dub-insight-strategy.webp",
    "alt": "Performance charts shown on a tablet beside a laptop"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Zid PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google, Snapchat, TikTok and Meta campaigns running off a product feed that is actually maintained.",
    "img": "/images/dub-insight-payments.webp",
    "alt": "Shopper holding a payment card while buying on a phone"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Zid CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, navigation, cart and checkout optimization, tested rather than assumed.",
    "img": "/images/dub-journey-compare.webp",
    "alt": "Shopper comparing products on a laptop at a desk"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Zid Email, WhatsApp & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing that makes the second order cheaper than the first, WhatsApp included.",
    "img": "/images/dub-insight-retention.webp",
    "alt": "Customer opening a delivered order at home"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Zid Development",
    "href": "/ecommerce-development/",
    "body": "Themes, CSS customization, API integrations and the performance work that keeps the store fast on mobile.",
    "img": "/images/noon-tile-spec.webp",
    "alt": "A flat screen monitor in a design workspace"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Zid Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and performance creative in Arabic and English, shot for the feed and the product page.",
    "img": "/images/noon-tile-video.webp",
    "alt": "A camera set for a product shoot"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "items": [
      "Product updates, launches and end-of-life handling in Arabic and English",
      "Categories kept to a defined taxonomy rather than growing wild",
      "Merchandising — featured products, bundles, upsells and cross-sells",
      "Marketplace listings kept in sync with the store catalog"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "items": [
      "Zid Pay, tax, invoicing and shipping settings maintained",
      "Promotions, coupons and campaign landing pages",
      "Content updates — pages, banners, navigation and seasonal sections"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Shipping & Fulfilment",
    "items": [
      "Zid Ship carrier mix and rates reviewed against actual delivery performance",
      "Free-shipping thresholds and COD settings tuned to margin",
      "Delivery promises, cut-offs and Ramadan schedules kept honest"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "items": [
      "Sales by channel, category and product with period comparison",
      "Store performance — conversion rate, AOV, sessions and repeat rate",
      "Payout reconciliation — orders, fees and deposits tied together"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Snapchat",
      "TikTok",
      "Meta"
    ],
    "title": "Traffic",
    "body": "Qualified Saudi sessions from Arabic and English search plus the social platforms where discovery happens, with creative made for each feed rather than cropped for it."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "body": "More of that traffic buying, from work on Arabic product pages, mada and Apple Pay checkout, BNPL placement and delivery promises shoppers believe."
  },
  {
    "labels": [
      "WhatsApp",
      "Email",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "body": "Second and third orders won without paying for the click again, which is what makes Saudi acquisition costs survivable."
  }
];

const buildItemsA = [
  "Zid store setup — plan selection, domain, theme and launch checklist",
  "Theme customization and CSS edits, Arabic RTL checked on real devices",
  "Store redesign with existing analytics and conversion data as the brief",
  "Migrations to and from Salla, Shopify, WooCommerce and Instagram-only selling",
  "App selection and configuration, kept deliberately small and reviewed quarterly"
];

const buildItemsB = [
  "Zid Pay activation — mada, Visa, Mastercard, Apple Pay and STC Pay",
  "Tabby and Tamara onboarding, placement and basket-threshold strategy",
  "Zid Ship setup — carrier mix, rate tables, COD and returns configuration",
  "Marketplace connectors — Amazon.sa, Mazeed and others kept in sync",
  "API and webhook integrations — ERP, POS, CRM and accounting systems"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Arabic navigation and menu structure",
      "Product discovery, search and filtering in both languages",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order, Arabic first",
      "Imagery, variant selection and stock messaging",
      "Trust elements — reviews, guarantees, delivery promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart page or drawer, and the continue-shopping path",
      "BNPL messaging and upsells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout payment order — mada, Apple Pay, STC Pay, COD",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout, monitoring and documentation of what changed"
    ]
  }
];

const stackCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email, SMS and WhatsApp platforms",
      "Reviews and user-generated content",
      "Loyalty, referrals and affiliates"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Tracking and server-side events",
      "Reporting and dashboards",
      "Attribution and post-purchase surveys"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Inventory and purchasing",
      "Zid Ship rates and labels",
      "Fulfilment and 3PL connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Site search and filtering",
      "Personalization and recommendations",
      "Support, helpdesk and returns"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM",
      "ERP and accounting",
      "ZATCA invoicing and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, Arabic and English content, SEO, paid media, CRO, retention, plus plan, Zid Pay, Zid Ship and app stack. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort, so sequencing is argued on evidence rather than preference."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move — Ramadan and White Friday included."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with theme and settings changes tested before they reach live shoppers."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV, repeat rate and channel contribution, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget and effort into what proved out, cut what did not, and add channels, marketplaces or GCC markets once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch a Zid store",
    "fit": "Setup & development — plan choice, theme, catalog, Zid Pay, Zid Ship and a launch checklist that covers invoicing from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Zid SEO — Arabic category and product optimization, technical foundation and content that earns non-brand Saudi traffic."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "Paid social & search — Snapchat, TikTok, Meta and Google structured for margin, with tracking reconciled to real orders."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Zid CRO — research, prioritised hypotheses and testing across category, product page, cart and checkout payment order."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "WhatsApp, email & retention — lifecycle flows, segmentation, post-purchase and win-back programmes in Arabic and English."
  },
  {
    "goal": "Fix payments & shipping",
    "fit": "Configuration & optimization — Zid Pay methods, Tabby, Tamara, Zid Ship carrier mix, COD and delivery promises."
  },
  {
    "goal": "Manage day-to-day operations",
    "fit": "Zid management — catalog, promotions, content, apps, shipping, payouts and reporting on a weekly rhythm."
  },
  {
    "goal": "Scale an established store",
    "fit": "Integrated growth strategy — every lane running on one plan, one forecast and one owner, marketplace and GCC expansion included."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "eCommerce-First Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Arabic-First, Not Translated",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Management + Marketing + Technology",
    "items": []
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "We Own the Payments Question",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Revenue-Focused Optimization",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Decisions",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Integrated Specialist Team",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  }
];

const whyUsBodies = [
  "We are not a web shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "Arabic copy, RTL layouts and Saudi buying behaviour are planned in from the start, not bolted onto an English store.",
  "On Zid these three are inseparable. Here they sit in one team, so the payment fix and the campaign change happen in the same week.",
  "Zid Pay activation, BNPL placement and payout reconciliation are inside the engagement, not left as homework.",
  "We report contribution after ad spend and COGS, not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so GA4, Zid and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "You own the store and every account. Reporting shows what we did, what it cost and what moved — including failures."
];

type CaseStudy = {
  name: string;
  sub: string;
  img: string;
  alt: string;
  challenge: string;
  services: string;
  strategy: string;
  execution: string;
  result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  {
    "name": "Dar Home",
    "sub": "Zid — homeware, Riyadh",
    "img": "/images/dub-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "challenge": "A furniture retailer running Zid on the free Starter plan, taking bank transfer and COD while competitors took mada and Apple Pay. Conversion sat at 0.5% and COD refusals ate the margin.",
    "services": "Zid management, CRO and paid social.",
    "strategy": "Move to a plan that can actually take Saudi payments, then rebuild the journey around how people buy furniture: BNPL first, delivery promise second.",
    "execution": "Growth plan upgrade, Zid Pay activation, Tabby and Tamara placement, Zid Ship carrier review and Arabic product pages with dimensions and delivery detail.",
    "result": "Conversion up to 1.2% in four months, COD share down from 71% to 34%, and shipping cost per order down 18%.",
    "metrics": [
      {
        "value": "1.2%",
        "label": "Conversion rate"
      },
      {
        "value": "34%",
        "label": "COD share"
      },
      {
        "value": "-18%",
        "label": "Shipping cost"
      }
    ]
  },
  {
    "name": "Volt Store",
    "sub": "Zid — electronics accessories, Dammam",
    "img": "/images/dub-ind-electronics.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "challenge": "One catalog selling in one place. Amazon.sa and Mazeed connectors were available in the dashboard and never switched on, while Arabic search demand went to competitors.",
    "services": "Zid SEO, marketplace management and marketing.",
    "strategy": "Make one catalog work everywhere: store, marketplaces and Arabic search, with pricing and stock kept in sync.",
    "execution": "Marketplace connector setup, feed and pricing rules, Arabic category content, and Snapchat campaigns pointed at margin-positive heroes.",
    "result": "Marketplace revenue added 38% on top of store sales within six months, organic revenue up 47%, with no extra headcount.",
    "metrics": [
      {
        "value": "+38%",
        "label": "Marketplace revenue"
      },
      {
        "value": "+47%",
        "label": "Organic revenue"
      },
      {
        "value": "3",
        "label": "Channels, one catalog"
      }
    ]
  },
  {
    "name": "Lulua Jewellery",
    "sub": "Zid — jewellery, Jeddah",
    "img": "/images/dub-ind-jewelry.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "challenge": "High-value baskets, low trust. No BNPL messaging on product pages, no WhatsApp follow-up, and gifting seasons planned the week they started.",
    "services": "Zid management, retention and creative.",
    "strategy": "Sell the occasion, not just the piece: gifting content, instalment clarity and a WhatsApp lifecycle for anniversaries and Eid.",
    "execution": "Arabic gifting guides, Tabby and Tamara placement with instalment maths on product pages, WhatsApp occasion flows and pre-built Eid creative.",
    "result": "AOV up 29%, repeat purchase rate up 33% over two gifting seasons, and WhatsApp-attributed revenue at 19% of total.",
    "metrics": [
      {
        "value": "+29%",
        "label": "AOV"
      },
      {
        "value": "+33%",
        "label": "Repeat rate"
      },
      {
        "value": "19%",
        "label": "WhatsApp revenue"
      }
    ]
  }
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list check-list-blue">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (
    <div className="zid-card-head">
      <span className="zid-tile zid-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ZidAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zid-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-chart-simple">Zid Agency</Pill>
              <h1>A Zid Agency That Treats Payments, Shipping and Sales as One Job</h1>
              <p className="lead">Management, marketing, development and creative for Zid stores — from a team that configures Zid Pay and Zid Ship properly, writes Arabic that sells, and reports on the riyals that actually land in your account.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zid-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  Zid audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zid-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-journey-discover.webp"
                  alt="Shopper holding a smartphone while browsing online"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zid-hero-stats">
                {heroStats.map((s) => (
                  <div className="zid-hero-stat" key={s.label}>
                    <span className="zid-hero-stat-icon">
                      <i className={s.icon} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>{s.value}</strong>
                      <span>{s.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Problem */}
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Zid challenges we solve</h2>
            <p className="lead">Zid gives Saudi retailers payments, shipping, invoicing and marketplace links in one Arabic dashboard. Most stores use a fraction of it — and pay for the rest in lost orders.</p>
          </div>
          <div className="zid-prob-grid">
            {problems.map((p) => (
              <article className="zid-prob-card" key={p.title}>
                <span className="zid-tile zid-tile-orange zid-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Zid services</h2>
            <p className="lead">Eight services across the whole store. Each links to the specialist page where the method lives — this page is about how they behave on Zid specifically.</p>
          </div>
          <div className="zid-services-grid">
            {services.map((s) => (
              <article className="zid-service-card" key={s.num}>
                <div className="zid-service-img">
                  <Image src={s.img} alt={s.alt} width={960} height={640} />
                </div>
                <p className="zid-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="zid-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Zid audit</Link> covers all eight plus your plan,
            payments and shipping setup. Package detail is on the{" "}
            <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Zid store management</h2>
            <p className="lead">Everything that has to happen every week whether or not anyone has time for it. Documented, scheduled, and visible to you on a shared board.</p>
          </div>
          <div className="zid-ops-grid">
            {opsCards.map((c) => (
              <article className="zid-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zid-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to
            how Saudi shoppers actually pay, ship and return. Selling on marketplaces too? We run noon and Amazon.sa alongside Zid — see our marketplace pages via the platforms menu.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Zid marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Zid the first lane runs through Arabic search, the social feeds Saudi shoppers live in, and the marketplaces your catalog can reach from the same dashboard.</p>
          </div>
          <div className="zid-lanes-grid">
            {lanes.map((lane) => (
              <article className="zid-lane-card" key={lane.title}>
                <div className="zid-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="zid-lane-label-item">
                      <h4 className="zid-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right zid-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down zid-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="zid-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Zid development &amp; technology</h2>
            <p className="lead">Zid is hosted, so there is no server to babysit — the build work is theme, apps, API integrations and configuration, done properly instead of accumulated by trial and error.</p>
          </div>
          <p className="zid-build-intro">Ten areas we work in on Zid. Plan choice and Zid Pay activation are where most engagements start, because a store that cannot take mada properly cannot convert properly.</p>
          <div className="zid-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="zid-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section zid-page zid-navy">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Zid CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks. We measure which one leaks most before changing anything — and on Zid the leak is usually Arabic product content, payment choice or the delivery promise, in that order.</p>
          </div>
          <div className="zid-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zid-journey-item">
                <h4 className="zid-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right zid-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zid-conv-grid">
            {conversionCards.map((c) => (
              <article className="zid-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list zid-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zid-closing zid-closing-navy">Zid's checkout is proven; what surrounds it usually is not. We change the journey against evidence, using the method on our CRO page — ask us and we will walk you through it.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Zid apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. Zid bundles payments, shipping and invoicing, which is exactly why the right stack is the smallest one that does the job — every extra app is a monthly fee and a page-speed cost.</p>
          </div>
          <div className="zid-stack-grid">
            {stackCards.map((c) => (
              <article className="zid-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zid-closing">Every engagement starts with an app and settings audit. Across recent Zid stores we took on, the average saving was a third of the app bill with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Zid growth process</h2>
            <p className="lead">Six steps. On Zid the audit has to cover payments, shipping and Arabic content as well as marketing, because the configuration is often the thing capping the conversion rate.</p>
          </div>
          <div className="zid-steps-grid">
            {steps.map((s) => (
              <article className="zid-step-card" key={s.num}>
                <p className="zid-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="zid-closing">The audit covers store, SEO, paid media, CRO, retention and platform configuration together. On Zid the constraint is payments or Arabic content roughly half the time.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Zid services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need two of these, not
              all eight.
            </p>
          </div>
          <div className="zid-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`zid-compare-row${i % 2 === 1 ? " zid-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Zid agency</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence on
              any of them.
            </p>
          </div>
          <div className="zid-why-grid">
            {whyUs.map((w, i) => (
              <article className="zid-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Zid results &amp; case studies</h2>
            <p className="lead">
              Three Zid engagements with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="zid-case-grid">
            {cases.map((c) => (
              <article className="zid-case-card" key={c.name}>
                <div className="zid-case-img">
                  <Image src={c.img} alt={c.alt} width={960} height={640} />
                </div>
                <h3>{c.name}</h3>
                <p className="zid-case-sub">{c.sub}</p>
                <div>
                  <p className="zid-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="zid-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="zid-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="zid-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="zid-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="zid-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="zid-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zid-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. FAQs */}
      <section className="section zid-page">
        <div className="container">
          <div className="zid-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Zid FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Zid conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section zid-page final-cta-blue zid-cta">
        <div className="container">
          <h2>Find out what your Zid store is leaving on the table</h2>
          <p className="lead">Book a Zid audit. We will review the store, Arabic and English content, Zid Pay, Zid Ship, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row zid-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zid
              audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
