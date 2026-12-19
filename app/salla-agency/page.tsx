import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Salla Agency | Saudi Arabia Store Management",
  description: "Salla agency for Saudi brands: Arabic RTL stores, mada, Mahally, ZATCA and delivered-order growth. Book an audit before Ramadan, not during it.",
  alternates: { canonical: "https://dazzlecommerce.com/salla-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/salla-agency/",
    siteName: "Dazzle Commerce",
    title: "Salla Agency | Saudi Arabia Store Management",
    description: "Salla agency for Saudi brands: Arabic RTL stores, mada, Mahally, ZATCA and delivered-order growth. Book an audit before Ramadan, not during it.",
    modifiedTime: "2026-12-15T23:14:13-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salla Agency | Saudi Arabia Store Management",
    description: "Salla agency for Saudi brands: Arabic RTL stores, mada, Mahally, ZATCA and delivered-order growth. Book an audit before Ramadan, not during it.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to start a Salla store in Saudi Arabia?",
    "a": "Choose a plan, register the business properly, connect domain, Salla Payments, shipping and ZATCA invoicing, then load Arabic product data before ads. How to open a store on Salla is easy; opening one that takes mada and delivers in Riyadh on time is the work."
  },
  {
    "q": "What are Salla seller fees and store costs?",
    "a": "Salla seller fees are mainly subscription by plan, plus payment-gateway charges, Tabby or Tamara agreements, apps, shipping and VAT on services. Plans change, so check the current pricing page; we model cost per delivered order, not the headline monthly number."
  },
  {
    "q": "Who can sell on Salla — what is the eligibility?",
    "a": "Saudi businesses and eligible freelancers with the commercial registration or freelance documentation, bank account and tax setup their activity requires. Regulated goods need their own licences; a storefront does not replace them."
  },
  {
    "q": "Salla or Zid for our brand?",
    "a": "Salla usually wins on app depth, themes, shipping partners and Mahally reach; Zid counters with its payments, shipping and API story. We run both and recommend from your catalogue and team, not a referral fee."
  },
  {
    "q": "What is Mahally, and should we list there?",
    "a": "Salla's marketplace shelf can put products in front of shoppers who never heard of you. Treat it as discovery with its own rules and margins, while your store keeps the customer relationship."
  },
  {
    "q": "How do mada, Apple Pay and BNPL get switched on?",
    "a": "Salla Payments activation with business documents, then Tabby and Tamara under their own agreements. Placement on product pages matters as much as activation for Saudi baskets."
  },
  {
    "q": "What about VAT and ZATCA e-invoicing?",
    "a": "Saudi VAT registration thresholds and ZATCA invoice requirements apply by turnover and activity. Configure tax and invoicing with your accountant at launch, not at quarter end."
  },
  {
    "q": "Can we migrate from Instagram, Zid or Shopify?",
    "a": "Yes, with catalogue, customers, URLs and redirects planned. Instagram sellers usually need product data built from scratch — captions are not a catalogue."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "Arabic RTL",
    "label": "Native, not translated"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "mada",
    "label": "Apple Pay and STC Pay"
  },
  {
    "icon": "fa-solid fa-seedling",
    "value": "Mahally",
    "label": "Extra Saudi shelf"
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "value": "ZATCA",
    "label": "Invoices in order"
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
    "title": "Salla Store Management",
    "href": "/ecommerce-management/",
    "body": "Catalogue, promotions, apps and shipping run weekly in Arabic and English, with Mahally listings kept in sync.",
    "img": "/images/dub-channel-store.webp",
    "alt": "Online store owner holding a packaged customer order"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Salla Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Snapchat, TikTok, Meta, Google and WhatsApp planned around Saudi paydays, Ramadan and White Friday.",
    "img": "/images/dub-acq-paid.webp",
    "alt": "Advertising performance dashboard on a laptop"
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Salla SEO",
    "href": "/ecommerce-seo/",
    "body": "Arabic category and product search, Saudi dialect where shoppers use it, technical limits stated honestly.",
    "img": "/images/dub-acq-earned.webp",
    "alt": "Search analytics charts on a laptop screen"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid Social and Search",
    "href": "/ecommerce-ppc/",
    "body": "Feeds maintained daily, creative in Arabic first, judged on delivered orders after COD refusals.",
    "img": "/images/dub-channel-acq.webp",
    "alt": "Screen showing eCommerce performance data visualisation"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Salla CRO",
    "href": "/conversion-rate-optimization/",
    "body": "RTL product pages, mada and Apple Pay prominence, BNPL placement and delivery promises tested on phones.",
    "img": "/images/dub-conv-conversion.webp",
    "alt": "Online checkout screen showing payment details and cart"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "WhatsApp and Retention",
    "href": "/email-retention-marketing/",
    "body": "Replenishment, abandoned checkout and VIP broadcasts in Arabic, with consent and restraint.",
    "img": "/images/dub-conv-retention.webp",
    "alt": "Phone showing unread email notifications"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Theme and App Development",
    "href": "/ecommerce-development/",
    "body": "Custom sections and a deliberately small app stack from Salla's store, speed checked after every addition.",
    "img": "/images/noon-tile-storefront.webp",
    "alt": "Two people reviewing a design on a desktop screen"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Arabic Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Product, UGC-style and campaign creative shot for Saudi feeds, abayas to coffee to skincare.",
    "img": "/images/dub-acq-creative.webp",
    "alt": "Photographer setting up studio lighting for product photography"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue in Arabic",
    "items": [
      "Names, variants and sizes standardised in Arabic first",
      "Categories shoppers recognise, not warehouse codes",
      "Mahally feed checked against store stock",
      "Bundles and gifts built for Saudi occasions"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Settings",
    "items": [
      "Salla Payments, VAT and ZATCA invoicing maintained",
      "Coupons and campaign pages with end dates",
      "Banners and menus updated for the season"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Shipping Across the Kingdom",
    "items": [
      "Carrier choice by city, from Riyadh same-day to remote areas",
      "COD and free-shipping thresholds tuned to refusal rates",
      "Ramadan cut-offs published before they bite"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting in Riyals",
    "items": [
      "Delivered revenue after COD refusals and returns",
      "Conversion, basket and repeat rate by channel",
      "App and ad costs in the same ledger"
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
      "Mahally"
    ],
    "title": "Discovery",
    "body": "Arabic search, social feeds Saudi shoppers live in, and Mahally as an extra shelf — each with creative made for it, not cropped into it."
  },
  {
    "labels": [
      "RTL pages",
      "mada",
      "BNPL"
    ],
    "title": "Checkout",
    "body": "Arabic product truth, Apple Pay and mada up front, Tabby or Tamara where baskets need splitting, delivery dates believed."
  },
  {
    "labels": [
      "WhatsApp",
      "Email",
      "Loyalty"
    ],
    "title": "Second Orders",
    "body": "Replenishment and gifting reminders in Arabic, so Ramadan customers return for White Friday without another click bought."
  }
];

const buildItemsA = [
  "Plan, domain, theme and commercial documents settled first",
  "RTL theme customisation checked on real Saudi phones",
  "Redesign briefed from analytics, not a rival's homepage",
  "Migration from Zid, Shopify, WooCommerce or Instagram selling",
  "Apps chosen sparingly from Salla's deep store"
];

const buildItemsB = [
  "Salla Payments: mada, cards, Apple Pay, STC Pay",
  "Tabby and Tamara onboarding and product-page placement",
  "Shipping partners, COD rules and returns by city",
  "ZATCA invoicing, VAT and accounting connections",
  "GA4 and ad pixels reconciled to delivered orders"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Arabic Discovery",
    "items": [
      "Menus in shoppers' words",
      "Search and filters in both languages",
      "Category pages with buying guidance"
    ]
  },
  {
    "title": "Product Page",
    "items": [
      "BNPL instalments visible early",
      "Delivery estimate by city",
      "Reviews and size truth in Arabic"
    ]
  },
  {
    "title": "Mobile Cart",
    "items": [
      "Sticky add-to-cart, RTL correct",
      "Free-shipping threshold progress",
      "WhatsApp help without hijacking checkout"
    ]
  },
  {
    "title": "Payment",
    "items": [
      "mada and Apple Pay first",
      "COD offered where it still profits",
      "Failed payments followed up same day"
    ]
  }
];

const stackCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing Apps",
    "items": [
      "WhatsApp and email platforms",
      "Reviews and loyalty",
      "Affiliate and influencer tracking"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "GA4 and server events",
      "Delivered-order dashboards",
      "Post-purchase surveys in Arabic"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "Inventory and purchasing",
      "Carrier labels and tracking",
      "3PL connections in Riyadh or Jeddah"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Care",
    "items": [
      "Arabic helpdesk and returns",
      "Site search that handles dialect",
      "Recommendations with stock awareness"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Finance",
    "items": [
      "Accounting and reconciliation",
      "ZATCA invoice archive",
      "Payment payout matching"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Store Audit",
    "body": "Plan, payments, Arabic content, apps, shipping and ads judged together."
  },
  {
    "num": "02",
    "title": "Leak Ranking",
    "body": "COD refusals, checkout drop-off and app bloat sized in riyals."
  },
  {
    "num": "03",
    "title": "Saudi Year Plan",
    "body": "Ramadan, Eid, back to school, National Day and White Friday mapped."
  },
  {
    "num": "04",
    "title": "Build and Fix",
    "body": "Theme, payments and catalogue repaired before media scales."
  },
  {
    "num": "05",
    "title": "Measure Delivered",
    "body": "Revenue after refusals, repeat rate and margin monthly."
  },
  {
    "num": "06",
    "title": "Expand Carefully",
    "body": "Mahally, marketplaces or GCC shipping once operations hold."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch beyond Instagram",
    "fit": "Catalogue, mada, shipping and ZATCA from day one."
  },
  {
    "goal": "Fix Arabic conversion",
    "fit": "RTL pages written, not machine-translated."
  },
  {
    "goal": "Reduce COD refusals",
    "fit": "Prepaid incentives, confirmation and carrier choice."
  },
  {
    "goal": "Prepare Ramadan properly",
    "fit": "Stock, creative and cut-offs a quarter ahead."
  },
  {
    "goal": "Use Mahally sensibly",
    "fit": "Discovery there, customers owned at home."
  },
  {
    "goal": "Cut app bloat",
    "fit": "Smallest stack that does the job, speed protected."
  },
  {
    "goal": "Grow repeat buyers",
    "fit": "WhatsApp replenishment in Arabic."
  },
  {
    "goal": "Sell across the GCC",
    "fit": "Currencies, duties and carriers planned honestly."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Salla Ecosystem Fluency",
    "items": []
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Arabic First, Saudi Dialect Aware",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Payments Owned, Not Delegated",
    "items": []
  },
  {
    "icon": "fa-solid fa-credit-card",
    "title": "COD Economics Understood",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "App Restraint",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Delivered-Order Reporting",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "One Team, One Ledger",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "You Own Every Account",
    "items": []
  }
];

const whyUsBodies = [
  "Themes, apps, Mahally and shipping partners known by use, not brochure.",
  "Copy and RTL layouts planned for Saudi shoppers from the first wireframe.",
  "mada, Apple Pay, STC Pay and BNPL activation sits inside the engagement.",
  "Refusals and returns are in our margin maths from week one.",
  "Every app must earn its fee and its page-speed cost.",
  "Gross sales flatter; delivered riyals decide.",
  "Store, ads and retention argued in one meeting.",
  "Store, domain, pixels and lists stay in your name."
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
    "name": "Illustrative: Riyadh modest-fashion label",
    "sub": "Salla — abayas and occasion wear",
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "challenge": "A loyal Instagram audience met thin Arabic product pages, no BNPL and delivery fees revealed late.",
    "services": "Store management, CRO and Snapchat creative.",
    "strategy": "Fix the Arabic buying journey before buying more traffic.",
    "execution": "Product pages rebuilt, Tabby and Tamara placed early, shipping thresholds tested, Mahally listed selectively.",
    "result": "Illustrative direction: steadier conversion and fewer COD refusals, never a guaranteed rate.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "COD refusals"
      },
      {
        "value": "Clearer",
        "label": "Arabic pages"
      }
    ]
  },
  {
    "name": "Illustrative: Jeddah coffee roaster",
    "sub": "Salla — specialty coffee",
    "img": "/images/dub-ind-food.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "challenge": "Strong first orders, weak second ones, and a catalogue organised by roast date instead of taste.",
    "services": "Arabic SEO, subscriptions and WhatsApp retention.",
    "strategy": "Turn a bag of beans into a replenishment habit.",
    "execution": "Categories rebuilt, brewing guides in Arabic, reorder reminders timed to consumption.",
    "result": "Illustrative direction: more repeat orders without proportional ad spend.",
    "metrics": [
      {
        "value": "More",
        "label": "Repeat orders"
      },
      {
        "value": "Owned",
        "label": "WhatsApp list"
      },
      {
        "value": "Calmer",
        "label": "Ad dependence"
      }
    ]
  },
  {
    "name": "Illustrative: Khobar skincare brand",
    "sub": "Salla — beauty and gifting",
    "img": "/images/dub-ind-beauty.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "challenge": "Ramadan and White Friday handled as emergencies, with hero stock-outs and missed carrier cut-offs.",
    "services": "Season planning, creative and operations.",
    "strategy": "Put the Saudi calendar inside the operating rhythm.",
    "execution": "Forecasts, pre-built Arabic campaigns, cut-off management and gift bundles.",
    "result": "Illustrative direction: peaks delivered with fewer complaints.",
    "metrics": [
      {
        "value": "Planned",
        "label": "Ramadan"
      },
      {
        "value": "Fewer",
        "label": "Stock-outs"
      },
      {
        "value": "Earlier",
        "label": "Creative"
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
            <p className="lead">Salla removes the technical excuse. What remains is Saudi retail: Arabic that persuades, mada at checkout, COD refusals, carrier cut-offs and noon and Amazon.sa one tap away.</p>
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
            <p className="lead">Eight services shaped by Salla's ecosystem — apps, Mahally, themes and payments — not a generic store checklist.</p>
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
            <p className="lead">The weekly work: catalogue, promotions, shipping and delivered-order reporting, visible on a shared board.</p>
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
            <p className="lead">Discovery, checkout and second orders. In Saudi Arabia those run through Snapchat, WhatsApp and Arabic search, so we plan them as one system.</p>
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
            <p className="lead">Hosted software, real choices: plan, theme, apps, payments and ZATCA. Configured deliberately, Salla is fast; accumulated by trial, it is slow and expensive.</p>
          </div>
          <p className="sal-build-intro">How to start a Salla store properly is mostly payments and product data. Salla seller fees are small beside a checkout that cannot take mada smoothly.</p>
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
            <p className="lead">We find the leak before redesigning anything — usually Arabic content, BNPL placement or a delivery promise nobody believes.</p>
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
          <p className="sal-closing sal-closing-navy">Salla's checkout is proven. The pages feeding it usually are not, and that is where testing pays.</p>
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
            <p className="lead">A deep app store is an advantage only with restraint. Each app adds fees, scripts and another thing to break in Ramadan.</p>
          </div>
          <div className="sal-stack-grid">
            {stackCards.map((c) => (
              <article className="sal-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sal-closing">Every engagement begins by auditing apps and settings, because deleting software is often the fastest speed work.</p>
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
            <p className="lead">Six stages, with payments and Arabic content audited beside marketing.</p>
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
          <p className="sal-closing">Configuration caps conversion more often than creative does. The audit treats them together.</p>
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
            <p className="lead">Launch, COD, Ramadan or repeat buyers — choose this quarter's real constraint.</p>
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
            <p className="lead">Eight claims you can test in the first month, starting with delivered-order reporting.</p>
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
            <p className="lead">Three illustrative Saudi patterns, directional only and labelled as such. Full write-ups on the case studies page.</p>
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
          <p className="lead">Book a Salla audit. We will review plan, payments, Arabic pages, apps, shipping, COD refusals and ZATCA setup, and name the two fixes worth doing first — whether or not you hire us.</p>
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
