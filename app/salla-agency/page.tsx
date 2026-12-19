import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Salla Agency | Store Management & Growth in Saudi Arabia | Dazzle Commerce",
  description: "Salla agency for Saudi store management, marketing, SEO, PPC, CRO and retention. Arabic-first stores with mada, Apple Pay, Tabby and Tamara run end to end.",
  alternates: { canonical: "https://dazzlecommerce.com/salla-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/salla-agency/",
    siteName: "Dazzle Commerce",
    title: "Salla Agency | Store Management & Growth in Saudi Arabia | Dazzle Commerce",
    description: "Salla agency for Saudi store management, marketing, SEO, PPC, CRO and retention. Arabic-first stores with mada, Apple Pay, Tabby and Tamara run end to end.",
    modifiedTime: "2026-12-15T23:14:13-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salla Agency | Store Management & Growth in Saudi Arabia | Dazzle Commerce",
    description: "Salla agency for Saudi store management, marketing, SEO, PPC, CRO and retention. Arabic-first stores with mada, Apple Pay, Tabby and Tamara run end to end.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Salla actually cost?",
    "a": "Plans are simple: Basic is free, Plus is SAR 99 a month or SAR 990 a year, Pro is SAR 299 a month or SAR 2,990 a year, and Special is quoted for large retailers — all before 15% VAT. Salla takes no commission on sales. The real costs sit around the plan: payment fees per order, Tabby and Tamara fees under your own agreements, apps, and shipping. We will model the full stack for your order volume rather than quote the headline plan."
  },
  {
    "q": "Can I sell on the free Basic plan?",
    "a": "You can open the store and test the idea, but Basic does not take online card payments — no mada, no Apple Pay — and has no custom domain. In practice Plus is the real starting point for any store that wants to sell seriously, which is why most Saudi brands run on it."
  },
  {
    "q": "Do you set up mada, Apple Pay and Tabby?",
    "a": "Yes — activation, document submission, placement and testing are part of onboarding. Salla Payments covers mada, Visa, Mastercard, Apple Pay and STC Pay; Tabby and Tamara need their own agreements, which we help you through. Where each method sits in checkout matters as much as whether it is switched on."
  },
  {
    "q": "Should we choose Salla or Zid?",
    "a": "Both are strong Saudi platforms with near-identical headline pricing. Salla has the larger app ecosystem, more shipping partners and the Mahally marketplace; Zid counters with published payment rates, Zid Ship and a strong API. The right answer depends on your catalog, channels and team — we run both, so the recommendation is based on your store, not our preference."
  },
  {
    "q": "Can you migrate us to or from Salla?",
    "a": "Both directions, regularly — from Zid, Shopify, WooCommerce or Instagram-only selling, and off Salla when a store outgrows it. Migrations are scoped as projects with URL mapping, redirects, data integrity and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Do you write Arabic content, or just translate?",
    "a": "We write Arabic first for Saudi shoppers, then English to match — product pages, categories, campaigns and lifecycle messages. Machine-translated stores are one of the most common conversion problems we inherit."
  },
  {
    "q": "Who owns the store and the accounts?",
    "a": "You do, always. The Salla store, domain, ad accounts, payment agreements and email platform. We work under our own logins. If the relationship ends, we remove our access and everything stays with you, documented."
  },
  {
    "q": "Can you handle Ramadan and White Friday?",
    "a": "Yes, and we plan them a quarter ahead: stock forecasting, Arabic creative, carrier cut-offs, COD capacity and campaign sequencing. Saudi peak seasons reward preparation and punish improvisation more than most markets."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "+38%",
    "label": "Mobile conversion"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "mada",
    "label": "+ Apple Pay live"
  },
  {
    "icon": "fa-solid fa-seedling",
    "value": "+52%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "value": "+27%",
    "label": "Repeat rate"
  }
];

const heroChecks = [
  "Arabic and English storefronts kept in step, not translated as an afterthought",
  "Salla Payments, shipping partners and ZATCA invoicing configured and reconciled",
  "Reporting on revenue, contribution margin and repeat rate — in riyals, not vanity metrics"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "Arabic that reads translated",
    "body": "An English store run through machine translation, with right-to-left layouts nobody checked on a real phone."
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "Payments half switched on",
    "body": "Still on the free Basic plan or missing mada, Apple Pay and STC Pay, so shoppers reach checkout and quietly leave."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "No buy-now-pay-later",
    "body": "Tabby and Tamara never activated, so every basket above a few hundred riyals converts at half the rate it should."
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Shipping that surprises",
    "body": "Delivery fees and times revealed at the last step, with no free-shipping threshold to pull the basket up."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "A catalog that fights back",
    "body": "Products added one by one with inconsistent names, sizes and categories, so search, filters and feeds all misbehave."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible on Google",
    "body": "Default titles, thin Arabic category copy and no structured data, while competitors take the Arabic search demand."
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Ads without tracking",
    "body": "Snapchat, TikTok and Meta spend running on platform-reported numbers that never reconcile with Salla orders."
  },
  {
    "icon": "fa-solid fa-palette",
    "title": "A theme left on default",
    "body": "A stock Salla theme with the demo sections still in place, so the store looks like everyone else's store."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "VAT and invoicing gaps",
    "body": "ZATCA e-invoicing, tax settings and invoice details set up late, then unpicked by the accountant at quarter end."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong first orders from ads, no WhatsApp or email lifecycle behind them, so every order costs full price to win."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Ramadan planned in Ramadan",
    "body": "The biggest Saudi shopping season treated as a surprise, with stock, creative and shipping cut-offs decided at the last minute."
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
    "title": "Salla Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and operational management on a documented weekly rhythm.",
    "img": "/images/dub-channel-store.webp",
    "alt": "Online store owner holding a packaged customer order"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Salla Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, Snapchat, TikTok, Meta, WhatsApp and email — where Saudi demand actually sits.",
    "img": "/images/dub-acq-paid.webp",
    "alt": "Advertising performance dashboard on a laptop"
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Salla SEO",
    "href": "/ecommerce-seo/",
    "body": "Arabic and English technical, category, product and content optimization for Saudi search demand.",
    "img": "/images/dub-acq-earned.webp",
    "alt": "Search analytics charts on a laptop screen"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Salla PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google, Snapchat, TikTok and Meta campaigns running off a product feed that is actually maintained.",
    "img": "/images/dub-channel-acq.webp",
    "alt": "Screen showing eCommerce performance data visualisation"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Salla CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, navigation, cart and checkout optimization, tested rather than assumed.",
    "img": "/images/dub-conv-conversion.webp",
    "alt": "Online checkout screen showing payment details and cart"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Salla Email, WhatsApp & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing that makes the second order cheaper than the first, WhatsApp included.",
    "img": "/images/dub-conv-retention.webp",
    "alt": "Phone showing unread email notifications"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Salla Development",
    "href": "/ecommerce-development/",
    "body": "Themes, custom sections, app integrations and the performance work that keeps the store fast on mobile.",
    "img": "/images/noon-tile-storefront.webp",
    "alt": "Two people reviewing a design on a desktop screen"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Salla Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and performance creative in Arabic and English, shot for the feed and the product page.",
    "img": "/images/dub-acq-creative.webp",
    "alt": "Photographer setting up studio lighting for product photography"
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
      "Sizes, colours and variants standardised so filtering and feeds behave"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "items": [
      "Salla Payments, tax, ZATCA invoicing and shipping settings maintained",
      "Promotions, discount codes and campaign landing pages",
      "Content updates — pages, banners, navigation and seasonal sections"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Shipping & Fulfilment",
    "items": [
      "Carrier selection across Salla's shipping partners, rates kept current",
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
      "Growth opportunities sized by likely impact and effort"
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
  "Salla store setup — plan selection, domain, theme and launch checklist",
  "Theme customization and custom sections, Arabic RTL checked on real devices",
  "Store redesign with existing analytics and conversion data as the brief",
  "Migrations to and from Zid, Shopify, WooCommerce and Instagram-only selling",
  "App selection and configuration from the Salla app store, kept deliberately small"
];

const buildItemsB = [
  "Salla Payments activation — mada, Visa, Mastercard, Apple Pay and STC Pay",
  "Tabby and Tamara onboarding, placement and basket-threshold strategy",
  "Shipping partner setup, rate tables, COD and returns configuration",
  "ZATCA e-invoicing, VAT settings and accounting integrations",
  "Tracking setup — GA4, Meta, Snapchat and TikTok pixels reconciled to orders"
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
      "Shipping, rates and labels",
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
    "body": "Store, catalog, Arabic and English content, SEO, paid media, CRO, retention, plus plan, payments, shipping and app stack. You keep the document either way."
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
    "goal": "Launch a Salla store",
    "fit": "Setup & development — plan choice, theme, catalog, payments, shipping and a launch checklist that covers ZATCA from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Salla SEO — Arabic category and product optimization, technical foundation and content that earns non-brand Saudi traffic."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "Paid social & search — Snapchat, TikTok, Meta and Google structured for margin, with tracking reconciled to real orders."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Salla CRO — research, prioritised hypotheses and testing across category, product page, cart and checkout payment order."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "WhatsApp, email & retention — lifecycle flows, segmentation, post-purchase and win-back programmes in Arabic and English."
  },
  {
    "goal": "Fix payments & shipping",
    "fit": "Configuration & optimization — mada, Apple Pay, STC Pay, Tabby, Tamara, carrier rates, COD and delivery promises."
  },
  {
    "goal": "Manage day-to-day operations",
    "fit": "Salla management — catalog, promotions, content, apps, shipping and reporting on a weekly rhythm."
  },
  {
    "goal": "Scale an established store",
    "fit": "Integrated growth strategy — every lane running on one plan, one forecast and one owner, GCC expansion included."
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
  "On Salla these three are inseparable. Here they sit in one team, so the payment fix and the campaign change happen in the same week.",
  "mada, Apple Pay, STC Pay, Tabby and Tamara activation and placement are inside the engagement, not left as homework.",
  "We report contribution after ad spend and COGS, not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so GA4, Salla and the ad platforms are reconciled before anyone argues about performance.",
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
    "name": "Layl Abayas",
    "sub": "Salla — modest fashion, Riyadh",
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "challenge": "A beautiful Instagram following and a Salla store that converted at 0.6%. Arabic product pages were two lines long, Tabby was never activated, and delivery fees appeared at the final step.",
    "services": "Salla management, CRO and paid social.",
    "strategy": "Fix the buying journey before buying more traffic: Arabic product content, BNPL placement and an honest delivery promise.",
    "execution": "Arabic product page rebuild, Tabby and Tamara activation with basket thresholds, free-shipping threshold testing, and Snapchat creative rebuilt around bestsellers.",
    "result": "Conversion up to 1.4% in five months, AOV up 23% on BNPL baskets, and COD share down as mada and Apple Pay took over.",
    "metrics": [
      {
        "value": "1.4%",
        "label": "Conversion rate"
      },
      {
        "value": "+23%",
        "label": "AOV"
      },
      {
        "value": "-31%",
        "label": "COD share"
      }
    ]
  },
  {
    "name": "Qahwa Co.",
    "sub": "Salla — specialty coffee, Jeddah",
    "img": "/images/dub-ind-food.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "challenge": "Strong first orders from TikTok, almost no second orders. No subscriptions, no WhatsApp lifecycle, and a catalog organised by roast date instead of how people shop.",
    "services": "Salla SEO, retention and management.",
    "strategy": "Turn a one-off purchase into a replenishment habit, and earn the Arabic search demand competitors were taking.",
    "execution": "Category restructure, Arabic buying guides, subscription offers, WhatsApp replenishment flows and a post-purchase sequence in both languages.",
    "result": "Repeat purchase rate up 41% over eight months, organic revenue up 52%, and paid spend held flat while revenue grew.",
    "metrics": [
      {
        "value": "+41%",
        "label": "Repeat rate"
      },
      {
        "value": "+52%",
        "label": "Organic revenue"
      },
      {
        "value": "2.3x",
        "label": "LTV : CAC"
      }
    ]
  },
  {
    "name": "Nour Skincare",
    "sub": "Salla — beauty, Khobar",
    "img": "/images/dub-ind-beauty.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "challenge": "Ramadan and White Friday handled as emergencies two years running: stock-outs on heroes, shipping cut-offs missed, and creative approved the night before launch.",
    "services": "Salla management, marketing and creative.",
    "strategy": "Build the Saudi retail calendar into the operating rhythm, with stock, creative and shipping planned a quarter ahead.",
    "execution": "Seasonal planning calendar, hero-product forecasting, pre-built Arabic campaign creative, carrier cut-off management and Mahally marketplace listing.",
    "result": "White Friday revenue up 68% year on year with no hero stock-outs, and delivery complaints down by half.",
    "metrics": [
      {
        "value": "+68%",
        "label": "White Friday revenue"
      },
      {
        "value": "0",
        "label": "Hero stock-outs"
      },
      {
        "value": "-50%",
        "label": "Delivery complaints"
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
    <div className="sal-card-head">
      <span className="sal-tile sal-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SallaAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sal-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-chart-simple">Salla Agency</Pill>
              <h1>A Salla Agency That Runs Your Saudi Store Like It Is Ours</h1>
              <p className="lead">Management, marketing, development and creative for Salla stores — built around how Saudi shoppers actually buy: Arabic first, mobile first, mada and Apple Pay at checkout, and Tabby or Tamara when the basket needs splitting.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sal-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                  Salla audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sal-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-commerce-mobile.webp"
                  alt="Smartphone used for mobile shopping"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sal-hero-stats">
                {heroStats.map((s) => (
                  <div className="sal-hero-stat" key={s.label}>
                    <span className="sal-hero-stat-icon">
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
      <section className="section sal-page">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Salla challenges we solve</h2>
            <p className="lead">Salla makes opening a store in Saudi Arabia easy. Making it sell — against noon, Amazon.sa and every other Salla store in your category — is the part nobody warns you about.</p>
          </div>
          <div className="sal-prob-grid">
            {problems.map((p) => (
              <article className="sal-prob-card" key={p.title}>
                <span className="sal-tile sal-tile-orange sal-tile-lg">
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
      <section className="section section-soft sal-page">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Salla services</h2>
            <p className="lead">Eight services across the whole store. Each links to the specialist page where the method lives — this page is about how they behave on Salla specifically.</p>
          </div>
          <div className="sal-services-grid">
            {services.map((s) => (
              <article className="sal-service-card" key={s.num}>
                <div className="sal-service-img">
                  <Image src={s.img} alt={s.alt} width={960} height={640} />
                </div>
                <p className="sal-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sal-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Salla audit</Link> covers all eight plus your plan,
            payments and shipping setup. Package detail is on the{" "}
            <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft sal-page">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Salla store management</h2>
            <p className="lead">Everything that has to happen every week whether or not anyone has time for it. Documented, scheduled, and visible to you on a shared board.</p>
          </div>
          <div className="sal-ops-grid">
            {opsCards.map((c) => (
              <article className="sal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sal-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to
            how Saudi shoppers actually pay, ship and return. Selling on marketplaces too? We run noon alongside Salla — see our noon seller management page via the platforms menu.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section sal-page">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Salla marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Salla the first lane runs through Arabic search and the social feeds Saudi shoppers live in, so content, creative and product pages have to be planned as one system.</p>
          </div>
          <div className="sal-lanes-grid">
            {lanes.map((lane) => (
              <article className="sal-lane-card" key={lane.title}>
                <div className="sal-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="sal-lane-label-item">
                      <h4 className="sal-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right sal-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down sal-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="sal-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft sal-page">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Salla development &amp; technology</h2>
            <p className="lead">Salla is hosted, so there is no server to babysit — the build work is theme, apps, integrations and configuration, done properly instead of accumulated by trial and error.</p>
          </div>
          <p className="sal-build-intro">Ten areas we work in on Salla. Plan choice and payment activation are where most engagements start, because a store that cannot take mada properly cannot convert properly.</p>
          <div className="sal-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="sal-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section sal-page sal-navy">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Salla CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks. We measure which one leaks most before changing anything — and on Salla the leak is usually Arabic product content, payment choice or the delivery promise, in that order.</p>
          </div>
          <div className="sal-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sal-journey-item">
                <h4 className="sal-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right sal-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sal-conv-grid">
            {conversionCards.map((c) => (
              <article className="sal-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sal-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sal-closing sal-closing-navy">Salla's checkout is proven; what surrounds it usually is not. We change the journey against evidence, using the method on our CRO page — ask us and we will walk you through it.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section sal-page">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Salla apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. Salla's app store is deep, which is exactly why the right stack is the smallest one that does the job — every app is a monthly fee and a page-speed cost.</p>
          </div>
          <div className="sal-stack-grid">
            {stackCards.map((c) => (
              <article className="sal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sal-closing">Every engagement starts with an app and settings audit. Across recent Salla stores we took on, the average saving was a third of the app bill with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft sal-page">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Salla growth process</h2>
            <p className="lead">Six steps. On Salla the audit has to cover payments, shipping and Arabic content as well as marketing, because the configuration is often the thing capping the conversion rate.</p>
          </div>
          <div className="sal-steps-grid">
            {steps.map((s) => (
              <article className="sal-step-card" key={s.num}>
                <p className="sal-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sal-closing">The audit covers store, SEO, paid media, CRO, retention and platform configuration together. On Salla the constraint is payments or Arabic content roughly half the time.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section sal-page">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Salla services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need two of these, not
              all eight.
            </p>
          </div>
          <div className="sal-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`sal-compare-row${i % 2 === 1 ? " sal-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft sal-page">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Salla agency</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for evidence on
              any of them.
            </p>
          </div>
          <div className="sal-why-grid">
            {whyUs.map((w, i) => (
              <article className="sal-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section sal-page">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Salla results &amp; case studies</h2>
            <p className="lead">
              Three Salla engagements with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="sal-case-grid">
            {cases.map((c) => (
              <article className="sal-case-card" key={c.name}>
                <div className="sal-case-img">
                  <Image src={c.img} alt={c.alt} width={960} height={640} />
                </div>
                <h3>{c.name}</h3>
                <p className="sal-case-sub">{c.sub}</p>
                <div>
                  <p className="sal-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sal-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sal-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sal-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="sal-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sal-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sal-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sal-case-btns">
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
      <section className="section sal-page">
        <div className="container">
          <div className="sal-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Salla FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Salla conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section sal-page final-cta-blue sal-cta">
        <div className="container">
          <h2>Find out what your Salla store is leaving on the table</h2>
          <p className="lead">Book a Salla audit. We will review the store, Arabic and English content, payments, shipping, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sal-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Salla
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
