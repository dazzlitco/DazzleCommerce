import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Commerce Layer Agency | Headless Commerce, SEO & Growth",
  description: "Commerce Layer agency for headless, multi-market stores: management, SEO, PPC, CRO, development and retention, with honest advice on API complexity and cost.",
  alternates: { canonical: "https://dazzlecommerce.com/commerce-layer-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/commerce-layer-agency/",
    siteName: "Dazzle Commerce",
    title: "Commerce Layer Agency | Headless Commerce, SEO & Growth",
    description: "Commerce Layer agency for headless, multi-market stores: management, SEO, PPC, CRO, development and retention, with honest advice on API complexity and cost.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Commerce Layer Agency | Headless Commerce, SEO & Growth",
    description: "Commerce Layer agency for headless, multi-market stores: management, SEO, PPC, CRO, development and retention, with honest advice on API complexity and cost.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Commerce Layer cost?",
    "a": "Commerce Layer pricing is generally plan-based with usage elements, and enterprise terms are negotiated — check current pricing before committing. The licence is rarely the big line: frontend build, integrations, content and ongoing development usually cost more. We scope total cost against the revenue the store has to carry and say plainly if a simpler platform would serve you better."
  },
  {
    "q": "Is headless right for us?",
    "a": "Headless earns its cost when you have multiple markets, currencies, channels or frontends, or a team that genuinely wants to run a separate frontend stack. For a single-market store with a small catalog, a hosted platform is usually faster, cheaper and easier to staff. We assess it against your roadmap rather than selling it as a default."
  },
  {
    "q": "Commerce Layer or Shopify Plus or commercetools?",
    "a": "Usually the decision turns on control versus convenience and market complexity. Commerce Layer gives you transactional APIs and multi-market modelling with your own frontend. Shopify Plus trades control for speed and simplicity. commercetools is the heavier composable option. We recommend based on catalog, markets and internal capability — not billable development."
  },
  {
    "q": "How long does a Commerce Layer implementation take?",
    "a": "Months rather than weeks for most multi-market builds — discovery, market and price-list modelling, frontend development, integrations, testing and training. Timelines compress when scope is disciplined. We scope in phases so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "What do we still need besides Commerce Layer?",
    "a": "A frontend, usually a CMS for content, often a PIM for catalog data, plus payments, tax, shipping and analytics providers. Commerce Layer is the transactional core, not the whole store. Budget and staffing for the surrounding stack is part of honest scoping."
  },
  {
    "q": "Can you take over a Commerce Layer store another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: market and price-list model, frontend, integrations, checkout, performance and tracking reconciliation. You keep that document whether or not we continue together."
  },
  {
    "q": "Can you migrate us to or from Commerce Layer?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects per language, catalog and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the data, the domain, the ad accounts and the email platform, subject to any Commerce Layer contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-plug",
    "value": "API-first",
    "label": "Headless commerce core"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Multi-market",
    "label": "Currencies & price lists"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+31%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "1.9s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Architecture scoped honestly — markets, price lists, inventory models and frontend cost weighed before you commit",
  "Catalog, promotions, checkout and order flows run as one operation across every market and channel",
  "Reporting by market, currency and margin, so expansion decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Headless cost, unclear return",
    "body": "A custom frontend and API programme signed before anyone checked whether the markets justify it."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "API integration sprawl",
    "body": "Frontend, CMS, PIM, ERP and payments wired together with no owner for the seams."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Markets modelled badly",
    "body": "Countries, currencies, tax and price lists copied per market until pricing cannot be trusted."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Inventory that disagrees",
    "body": "Stock locations, reservations and ERP quantities drifting apart across markets."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Localized in name only",
    "body": "Translated frontend, but local payment, delivery and returns ignored per market."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow custom frontend",
    "body": "A bespoke storefront heavier than the monolith it replaced, hurting rankings and conversion."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in headless",
    "body": "Rendering, canonicals, hreflang and sitemaps mishandled in the custom frontend."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Hosted or custom checkout flows that ignore how each market actually pays."
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "Promotions nobody can audit",
    "body": "Coupons, gift cards and price rules layered until margin leaks invisibly."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by market or segment."
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Frontend releases that break trading",
    "body": "Deploys without staging, contract tests or rollback, straight into peak season."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A frontend agency, a systems integrator and a marketing team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Commerce Layer Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day catalog, pricing, promotions and market management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Commerce Layer Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Commerce Layer SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language and market you sell in."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Commerce Layer PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off feeds reconciled per market and currency."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Commerce Layer CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Frontend, product-page, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Commerce Layer Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by market and segment, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Commerce Layer Development",
    "href": "/ecommerce-development/",
    "body": "Frontend development, API integrations, checkout work and the release discipline headless demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Commerce Layer Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and content production, localized properly rather than translated at the last minute."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes and packaging supplies stacked in a warehouse",
    "items": [
      "SKUs, price lists and markets kept to a defined model",
      "Catalog data synced from PIM or ERP with checks, not hope",
      "Merchandising — bundles, cross-sells and market assortments"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Commerce Operations",
    "img": "/images/ecommerce-management-hero.webp",
    "alt": "Warehouse aisle stacked with boxes and pallets",
    "items": [
      "Promotions, coupons and gift cards governed and audited",
      "Tax, shipping zones and payment gateways per market",
      "Checkout and order-flow configuration reviewed before campaigns"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/b2b-hero.webp",
    "alt": "A forklift moving pallets through a distribution warehouse",
    "items": [
      "Order states, payments and fulfilment monitored across markets",
      "Inventory locations, reservations and oversell rules watched",
      "Returns, cancellations and exceptions reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/services-why-choose.webp",
    "alt": "Analytics dashboard showing eCommerce revenue, conversion rate and channel performance",
    "items": [
      "Sales by market, currency, channel and product with period comparison",
      "Conversion rate, AOV, sessions and repeat rate per frontend",
      "Growth opportunities sized by likely impact and effort"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Google Ads",
      "Meta Ads",
      "Content"
    ],
    "title": "Traffic",
    "img": "/images/artcat-hero.webp",
    "alt": "Laptop showing a search engine results page used to research category page demand",
    "body": "Qualified sessions in each market and language, with frontend content and category pages written for that audience rather than translated as an afterthought."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-development-kitchenary-desktop.webp",
    "alt": "Laptop on a kitchen counter showing a bright cookware eCommerce store",
    "body": "More of that traffic buying, from research-led work on category pages, product pages, search and a checkout that shows local payment and delivery early."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/tlv-hero.webp",
    "alt": "Returning customer shopping online at home, the repeat purchase a retention curve is built from",
    "body": "Second and third orders won by market and segment, without paying for the click again — which is what makes headless maths work."
  }
];

const buildItemsA = [
  "Commerce Layer implementation support — market, currency and price-list architecture",
  "Headless frontend development with performance and SEO budgets",
  "Multi-market and multi-language configuration with local payment and tax",
  "Migrations from Shopify, Magento, commercetools and custom platforms",
  "Checkout options — hosted or custom — assessed honestly against your team"
];

const buildItemsB = [
  "API and system integrations — ERP, PIM, WMS, POS, CRM and payments",
  "Promotions, gift cards, subscriptions and B2B pricing configuration",
  "Inventory modelling — locations, reservations and oversell protection",
  "Performance optimization against Core Web Vitals and real device data",
  "Release management, staging, contract testing, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure per language and market",
      "Search and filtering that stays fast against the API",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Variant, stock and delivery messaging per market",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across currencies, promotions and gift cards",
      "Accessories and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, local payment options and delivery clarity per market",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per market, monitoring and documentation"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing",
    "items": [
      "Email & SMS platforms",
      "Reviews and UGC",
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
      "Inventory and order management",
      "Carriers, rates and labels per market",
      "Fulfilment and 3PL connections"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Customer Experience",
    "items": [
      "Site search and personalization",
      "Recommendations and merchandising",
      "Support, helpdesk and returns"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM",
      "ERP and PIM",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Storefront, APIs, market model, SEO, paid media, CRO and retention, plus integrations and release process. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per market, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with frontend and API changes going through staging before they touch trading."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by market, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add markets or channels once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Commerce Layer",
    "fit": "Implementation support — market and price-list architecture, frontend, integrations and launch checklist."
  },
  {
    "goal": "Sell in a new country",
    "fit": "Market expansion — currency, tax, payment, carrier and localized SEO configured from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Headless SEO — rendering, hreflang, category and product optimization in every market."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene per market first, then Search, Shopping and Performance Max for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Commerce Layer CRO — research, prioritised hypotheses and testing across frontend, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by market and customer group."
  },
  {
    "goal": "Fix integrations and releases",
    "fit": "Technical clean-up — API contracts, staging, monitoring and performance work."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane and market running on one plan, one forecast and one owner."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "eCommerce-First Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Management + Marketing + Technology",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Honest Platform Advice",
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
    "icon": "fa-solid fa-code-branch",
    "title": "Proper Engineering Practice",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  }
];

const whyUsBodies = [
  "We are not a dev shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "In headless these three are inseparable. Here they sit in one team, so the API fix and the campaign change happen in the same week.",
  "If headless is the wrong fit for your markets or team, we will say so and recommend the simpler platform instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by market and currency — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Commerce Layer and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, contract tests and rollback. No frontend releases straight to production on a Friday.",
  "You own the store and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Vela Outdoor",
    "sub": "Commerce Layer — apparel, 6 markets",
    "img": "/images/aus-ind-sports.webp",
    "alt": "Athletes training with resistance equipment in a gym",
    "challenge": "Six markets run as six copied stores, with pricing and stock drifting between them.",
    "services": "Commerce Layer management, SEO and development.",
    "strategy": "One market and price-list model, localized frontends, and inventory reservations that stop overselling.",
    "execution": "Market architecture rebuild, hreflang and category content, checkout localization per market.",
    "result": "Organic revenue up 31% in seven months, oversell cancellations down to near zero.",
    "metrics": [
      {
        "value": "+31%",
        "label": "Organic revenue"
      },
      {
        "value": "6",
        "label": "Markets unified"
      },
      {
        "value": "1.9s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Casa Lumen",
    "sub": "Commerce Layer — homeware, DTC + wholesale",
    "img": "/images/usa-ind-home.webp",
    "alt": "Apartment living room with grey sofa and city-view windows",
    "challenge": "Wholesale pricing in spreadsheets while the DTC store ran on a platform that could not model it.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Customer-specific price lists and approvals in Commerce Layer, ERP-synced, one frontend for both audiences.",
    "execution": "Price-list architecture, ERP integration, account migration and approval workflow.",
    "result": "Manual quote handling fell sharply and wholesale repeat ordering moved online in one quarter.",
    "metrics": [
      {
        "value": "-44%",
        "label": "Manual quotes"
      },
      {
        "value": "+27%",
        "label": "Wholesale repeat rate"
      },
      {
        "value": "ERP",
        "label": "Prices synced"
      }
    ]
  },
  {
    "name": "Nordform Living",
    "sub": "Commerce Layer — furniture, headless rebuild",
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "challenge": "A custom frontend slower than the monolith it replaced, with SEO lost in the headless move.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Performance budget, rendering and hreflang fixes, then product-page work the speed gains exposed.",
    "execution": "Frontend performance programme, SEO remediation and nine lifecycle flows by market.",
    "result": "Mobile load time nearly halved and repeat rate up within two quarters.",
    "metrics": [
      {
        "value": "-47%",
        "label": "Mobile load time"
      },
      {
        "value": "9",
        "label": "Flows live"
      },
      {
        "value": "+21%",
        "label": "Repeat rate"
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
    <div className="cml-card-head">
      <span className="cml-tile cml-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function CommerceLayerAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cml-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Commerce Layer Agency</Pill>
              <h1>A Commerce Layer Agency for Headless Stores That Have to Trade, Not Just Demo</h1>
              <p className="lead">Management, marketing, development and creative for Commerce Layer — built around what the platform does best: an API-first, headless commerce engine for multi-market, multi-currency selling, with your own frontend, run by a team that owns the trading as well as the technology.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cml-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Commerce Layer audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cml-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-hero.webp"
                  alt="Container port at sunrise representing cross-border eCommerce trade"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cml-hero-stats">
                {heroStats.map((s) => (
                  <div className="cml-hero-stat" key={s.label}>
                    <span className="cml-hero-stat-icon">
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
      <section className="section cml-page">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Commerce Layer challenges we solve</h2>
            <p className="lead">Commerce Layer gives you commerce APIs — markets, price lists, inventory, promotions, checkout, orders — and deliberately leaves the frontend, content and much of the experience to you. That freedom is the point, and the cost. Most problems we see are architecture decisions nobody consciously made.</p>
          </div>
          <div className="cml-prob-grid">
            {problems.map((p) => (
              <article className="cml-prob-card" key={p.title}>
                <span className="cml-tile cml-tile-orange cml-tile-lg">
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
      <section className="section section-soft cml-page">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Commerce Layer services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Commerce Layer specifically.</p>
          </div>
          <div className="cml-services-grid">
            {services.map((s) => (
              <article className="cml-service-card" key={s.num}>
                <p className="cml-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="cml-closing">
            Not sure where to start? A{" "}
            <Link href="/contact/">Commerce Layer audit</Link> covers all eight plus the platform setup and its limits.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft cml-page">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Commerce Layer store management</h2>
            <p className="lead">Everything that has to happen every week on Commerce Layer, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="cml-ops-grid">
            {opsCards.map((c) => (
              <article className="cml-ops-card" key={c.title}>
                <Image
                  className="cml-card-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cml-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Commerce Layer actually behaves — its strengths, its settings and its limits.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section cml-page">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Commerce Layer marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Commerce Layer the order matters: fix the foundation first, then buy traffic, then keep the customers you win.</p>
          </div>
          <div className="cml-lanes-grid">
            {lanes.map((lane) => (
              <article className="cml-lane-card" key={lane.title}>
                <Image
                  className="cml-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="cml-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="cml-lane-label-item">
                      <h4 className="cml-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right cml-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down cml-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="cml-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft cml-page">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Commerce Layer development &amp; technology</h2>
            <p className="lead">Commerce Layer is API-first, so the work is frontend, integrations and data modelling rather than fighting a closed platform — planned around the operation the business has to run commercially in every market.</p>
          </div>
          <Image
            className="cml-build-img"
            src="/images/our-technology-stack-hero.webp"
            alt="Workspace with computers showing eCommerce performance graphs"
            width={1920}
            height={960}
          />
          <p className="cml-build-intro">Ten areas we work in on Commerce Layer. The market, price-list and inventory model is where most engagements start, because it is where cost and risk quietly accumulate.</p>
          <div className="cml-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="cml-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section cml-page cml-navy">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Commerce Layer CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a multi-market headless store it leaks in several countries and currencies at once. We measure which step and which market leaks most before changing anything.</p>
          </div>
          <div className="cml-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cml-journey-item">
                <h4 className="cml-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right cml-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cml-conv-grid">
            {conversionCards.map((c) => (
              <article className="cml-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cml-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cml-closing cml-closing-navy">
            Commerce Layer pages and checkout are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section cml-page">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Commerce Layer apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. Commerce Layer is the transactional core; the right stack around it is the smallest one that does the job in every market.</p>
          </div>
          <div className="cml-stack-grid">
            {stackCards.map((c) => (
              <article className="cml-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cml-closing">Every engagement starts with a stack and integration audit. Across recent Commerce Layer setups we have taken on, consolidation typically removes duplicate tools and fragile workarounds with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft cml-page">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Commerce Layer growth process</h2>
            <p className="lead">Six steps. On Commerce Layer the audit has to cover platform setup and integrations as well as marketing, because one wrong setting can cap a whole channel’s conversion rate.</p>
          </div>
          <div className="cml-steps-grid">
            {steps.map((s) => (
              <article className="cml-step-card" key={s.num}>
                <p className="cml-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="cml-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Commerce Layer the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section cml-page">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Commerce Layer services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most Commerce Layer stores need two of these, not all eight.</p>
          </div>
          <div className="cml-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`cml-compare-row${i % 2 === 1 ? " cml-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft cml-page">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Commerce Layer agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them, Commerce Layer included.</p>
          </div>
          <div className="cml-why-grid">
            {whyUs.map((w, i) => (
              <article className="cml-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section cml-page">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Commerce Layer results &amp; case studies</h2>
            <p className="lead">Three Commerce Layer engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="cml-case-grid">
            {cases.map((c) => (
              <article className="cml-case-card" key={c.name}>
                <Image
                  className="cml-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="cml-case-sub">{c.sub}</p>
                <div>
                  <p className="cml-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cml-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cml-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cml-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="cml-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cml-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cml-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cml-case-btns">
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
      <section className="section cml-page">
        <div className="container">
          <div className="cml-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Commerce Layer FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Commerce Layer conversations, pricing and limits included. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section cml-page final-cta-blue cml-cta">
        <div className="container">
          <h2>Find out what your Commerce Layer store is costing you</h2>
          <p className="lead">Book a Commerce Layer audit. We will review the market model, frontend, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row cml-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Commerce Layer audit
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
