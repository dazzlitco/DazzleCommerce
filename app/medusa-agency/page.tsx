import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Medusa Agency | Headless Commerce Management, SEO & Growth",
  description: "Medusa agency for Node.js and TypeScript headless commerce: Medusa 2.0 modules, storefront development, migration, SEO and trading management.",
  alternates: { canonical: "https://dazzlecommerce.com/medusa-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/medusa-agency/",
    siteName: "Dazzle Commerce",
    title: "Medusa Agency | Headless Commerce Management, SEO & Growth",
    description: "Medusa agency for Node.js and TypeScript headless commerce: Medusa 2.0 modules, storefront development, migration, SEO and trading management.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medusa Agency | Headless Commerce Management, SEO & Growth",
    description: "Medusa agency for Node.js and TypeScript headless commerce: Medusa 2.0 modules, storefront development, migration, SEO and trading management.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What does Medusa development cost?",
    "a": "The core is MIT-licensed, so there is no licence line to budget. The money goes on engineering: module and workflow work, the storefront, integrations, hosting or Medusa Cloud, and the upgrades that keep you current. A focused build on the Next.js starter is a different budget from a multi-region B2B programme, so we price against a written scope rather than a platform tariff."
  },
  {
    "q": "Should we upgrade to Medusa 2.0?",
    "a": "If you are still on v1, plan it rather than postponing it indefinitely. Medusa 2.0 rebuilt the core around standalone modules, links and workflows, so old plugins and services need rework, not a version bump. We inventory every customisation first, then decide what the new modules now give you for free and what genuinely has to be rewritten."
  },
  {
    "q": "Medusa Cloud or self-hosting?",
    "a": "Medusa Cloud removes much of the infrastructure burden; self-hosting keeps everything in your own cloud account and asks you to run Postgres, Redis, workers, deploys and monitoring properly. We choose on your team, data requirements and appetite for operations, not on ideology — and we can run either."
  },
  {
    "q": "Can you migrate us to Medusa from Shopify, WooCommerce or Magento?",
    "a": "Yes, and the data model is the work: products and variants into the Product module, price lists and currencies into Pricing, stock into Inventory and stock locations, plus customers, order history and redirects. We rehearse the import on staging and agree a rankings-protection plan before cutover."
  },
  {
    "q": "Can you migrate us off Medusa?",
    "a": "Also yes. If engineering capacity has shrunk and a hosted platform now fits better, we will say so and move you cleanly — catalogue, customers, URLs and integrations — rather than defending a codebase that no longer suits the business."
  },
  {
    "q": "Is Medusa suitable for B2B or a marketplace?",
    "a": "It is one of the more credible open-source answers, because customer groups, price lists, sales channels and custom modules let you model contract pricing, approvals or vendors instead of bending a retail checkout. Suitable is not the same as out of the box, though; those flows are designed and built, and we scope them honestly."
  },
  {
    "q": "Do we need a custom storefront, or is the starter enough?",
    "a": "Medusa ships no theme, so a frontend is always yours. The Next.js starter, properly finished, carries many stores; a bespoke storefront earns its cost when brand experience, content commerce, an app or several frontends over one backend demand it."
  },
  {
    "q": "Who owns the code, data and accounts?",
    "a": "You do. Work happens in your repositories where possible, under our own logins, with the database, domain, ad accounts and email platform in your name. If we part ways you keep a documented codebase, not a hostage."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-code",
    "value": "Node + TS",
    "label": "One language, front to back"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "2.0",
    "label": "Standalone commerce modules"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "MIT",
    "label": "Open-source core, no licence"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "API-first",
    "label": "Store and Admin APIs"
  }
];

const heroChecks = [
  "Modules, links and workflows modelled around your operation — not custom code where Medusa 2.0 already has an answer",
  "Upgrades, staging and monitoring treated as trading infrastructure, because an unpatched backend is a revenue risk",
  "SEO, feeds, CRO and retention run by the same team that can actually change the checkout"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "A v1 codebase nobody dares upgrade",
    "body": "Plugins and services written for the old architecture, so every Medusa release widens the gap you will eventually pay to close."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Workflows no one can trace",
    "body": "Order, payment and fulfilment steps scattered across subscribers and custom code until a failed capture takes a day to diagnose."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Modules bent out of shape",
    "body": "Pricing or Inventory hacked for one promotion, instead of a link, a price list or a small custom module with clean boundaries."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "The starter storefront, shipped as-is",
    "body": "Demo components, demo checkout and demo metadata still in production a year after launch."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Postgres and Redis left to fend for themselves",
    "body": "No connection tuning, no worker monitoring, event queues backing up quietly behind a healthy-looking homepage."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Sales channels in name only",
    "body": "One catalogue and one price list pushed at every market, with tax, currency and delivery sorted out by apology email."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Stock locations that disagree",
    "body": "Inventory module, warehouse and storefront each telling a different story, so overselling becomes a customer-service job."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Admin extensions your team avoids",
    "body": "Merchandisers exporting to spreadsheets because the Admin was never extended for how they actually work."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Headless, but slow",
    "body": "An API-first backend behind an overweight frontend bundle, unoptimised images and server calls that should have been cached."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "SEO treated as a plugin you forgot",
    "body": "No sitemap discipline, canonicals or structured data, because on Medusa nobody installs those for you."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Integrations without owners",
    "body": "ERP, PIM and payment providers connected at launch and unmonitored since, failing silently at the worst moment."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Two vendors, one argument",
    "body": "Developers blaming marketing, marketing blaming the roadmap, and the store's number owned by neither."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Medusa Store Management",
    "href": "/ecommerce-management/",
    "body": "Catalogue, price lists, promotions, sales channels and stock locations run on a weekly rhythm your team can see."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Medusa Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Search, paid, social and content planned per market, with landing pages the frontend team can actually ship."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Medusa SEO",
    "href": "/ecommerce-seo/",
    "body": "Rendering, sitemaps, canonicals, schema and category content — built into the storefront, since there is no SEO app to install."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Medusa PPC and Product Feeds",
    "href": "/ecommerce-ppc/",
    "body": "Feeds generated from the Product and Pricing modules, kept honest on stock and price, then Search, Shopping and Meta on top."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Medusa CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product page, cart and checkout experiments, implemented in your frontend rather than queued behind another agency."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Medusa Email and Retention",
    "href": "/email-retention-marketing/",
    "body": "Order and customer events wired into lifecycle flows by segment and language, so repeat revenue is not an afterthought."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Medusa Development",
    "href": "/ecommerce-development/",
    "body": "Custom modules, workflows, Admin extensions, payment and fulfilment providers, upgrades and performance work."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Medusa Creative and Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product and campaign content localised properly, with a CMS setup merchandisers can use without a developer ticket."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue and Pricing",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "items": [
      "Products, variants and options kept to a taxonomy someone designed on purpose",
      "Price lists for sales, customer groups and contract terms, with end dates",
      "Collections, categories and cross-sells merchandised, not merely imported",
      "Media and attribute completeness checked before campaigns point at a page"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Admin and Configuration",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "items": [
      "Sales channels, regions, tax and currencies configured per market",
      "Promotions and campaigns set up in the Promotion module, tested before they go live",
      "Admin extensions and widgets where your team's workflow needs them"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders and Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing a candle and home fragrance category page grid",
    "items": [
      "Order, payment and fulfilment states watched, including the workflows behind them",
      "Stock locations, shipping options and delivery promises kept accurate",
      "Returns, exchanges and failed captures reviewed as exceptions, daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting That Reconciles",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands holding a branded delivery box, the unboxing moment that sets up a second order",
    "items": [
      "Revenue by channel, region and category, tied back to Medusa orders",
      "Conversion, average order value and repeat rate, with the caveats stated",
      "Next actions ranked by likely impact against engineering effort"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Feeds",
      "Paid search",
      "Content"
    ],
    "title": "Earn the Visit",
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Desktop monitor showing mobile content layouts in a bright office",
    "body": "A frontend you control can publish the category and guide pages search demand actually asks for, in each language, rendered fast enough to rank."
  },
  {
    "labels": [
      "CRO",
      "Checkout",
      "Search"
    ],
    "title": "Convert the Visit",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing a furniture storefront homepage on a styled desk",
    "body": "Site search, filtering, product pages and a cart you own outright — so friction can be removed in code, not worked around with apps."
  },
  {
    "labels": [
      "Email",
      "Events",
      "Loyalty"
    ],
    "title": "Bring Them Back",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing search results for a gardening guide on a wooden desk",
    "body": "Customer and order events flowing into lifecycle marketing, which is where an open-source build starts paying its engineering bill."
  }
];

const buildItemsA = [
  "Medusa 2.0 implementations, on Medusa Cloud or your own infrastructure",
  "v1 to 2.0 upgrades, with every plugin and service inventoried first",
  "Next.js storefronts, from a finished starter to a bespoke frontend",
  "Custom modules and module links with boundaries the next developer will thank you for",
  "Workflows for orders, approvals, quotes and fulfilment that can be traced when they fail"
];

const buildItemsB = [
  "Payment, tax and fulfilment providers, including the local ones your markets expect",
  "ERP, PIM, WMS, POS and CRM integrations with retries, logging and alerts",
  "Admin extensions, widgets and custom routes for your merchandisers",
  "Postgres, Redis, workers and caching tuned against real traffic",
  "Staging, code review, migrations and rollback as standard practice"
];

const journeyLabels = [
  "Land",
  "Browse",
  "Product",
  "Cart",
  "Checkout",
  "Return"
];

const conversionCards = [
  {
    "title": "Finding Products",
    "items": [
      "Navigation and categories per sales channel",
      "Search and filters that stay quick at catalogue scale",
      "Category content written for buyers, not only crawlers"
    ]
  },
  {
    "title": "The Product Page",
    "items": [
      "Variant, stock-location and delivery messaging that is true",
      "Price-list and promotion display without surprises",
      "Reviews, guarantees and returns where doubt actually happens"
    ]
  },
  {
    "title": "Cart in Your Code",
    "items": [
      "Cart behaviour under B2C and contract pricing alike",
      "Accessories and bundles that do not hijack the flow",
      "Mobile tap targets and a sticky add-to-cart that earns its place"
    ]
  },
  {
    "title": "Checkout and Testing",
    "items": [
      "Local payment providers and shipping options shown early",
      "Experiments with a hypothesis and a stop rule",
      "Releases through staging, monitored after they land"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Discovery",
    "items": [
      "Search engines such as Algolia or Meilisearch",
      "Recommendations and merchandising",
      "Reviews and user content"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Marketing",
    "items": [
      "Email and SMS fed by Medusa events",
      "Loyalty, referrals and affiliates",
      "Product feeds for Google and Meta"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Measurement",
    "items": [
      "Server-side tracking from the backend",
      "Dashboards reconciled to orders",
      "Error and uptime monitoring"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Operations",
    "items": [
      "ERP, PIM and warehouse systems",
      "Carriers, labels and returns portals",
      "Accounting and reconciliation"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Service",
    "items": [
      "Helpdesk with order context",
      "CMS for content commerce",
      "Customer data and consent"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Read the Repository",
    "body": "Version, modules, custom code, integrations and hosting, alongside catalogue, traffic and conversion. The document is yours either way."
  },
  {
    "num": "02",
    "title": "Name the Constraint",
    "body": "Upgrade debt, a slow frontend, thin search presence or a checkout leak — sized, so we argue about evidence rather than taste."
  },
  {
    "num": "03",
    "title": "Sequence the Roadmap",
    "body": "Ninety days in detail, a year in outline, with engineering and trading work on one board and named owners."
  },
  {
    "num": "04",
    "title": "Ship Weekly",
    "body": "Storefront, module and campaign changes through staging and review, in small releases you can roll back."
  },
  {
    "num": "05",
    "title": "Measure Honestly",
    "body": "Revenue, conversion and repeat rate by channel and region, plus what we tried that did not work."
  },
  {
    "num": "06",
    "title": "Extend Carefully",
    "body": "New regions, channels or B2B flows once the core is stable enough to carry them without heroics."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Medusa 2.0",
    "fit": "Architecture, modules, storefront and integrations, phased so trading starts on a solid core."
  },
  {
    "goal": "Escape a v1 codebase",
    "fit": "Upgrade inventory, plugin-by-plugin decisions and a migration plan with a rehearsal."
  },
  {
    "goal": "Open a new market",
    "fit": "Region, currency, tax, payment and fulfilment configuration with localised SEO from day one."
  },
  {
    "goal": "Sell B2B properly",
    "fit": "Customer groups, contract price lists, quote and approval workflows, ERP sync."
  },
  {
    "goal": "Fix a slow storefront",
    "fit": "Frontend bundle, caching, media and API calls measured on real devices, then budgeted."
  },
  {
    "goal": "Grow organic revenue",
    "fit": "Technical SEO in the frontend plus category and guide content per language."
  },
  {
    "goal": "Stop integration fires",
    "fit": "Logging, retries and alerts on ERP, payment and fulfilment connections."
  },
  {
    "goal": "Hand over the whole store",
    "fit": "Development, trading and marketing under one team, one forecast and one owner."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "TypeScript Is Our Home Turf",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Commerce Before Code",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "We Will Talk You Out of Medusa",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Margin, Not ROAS Theatre",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Upgrades Without Drama",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "One Board, One Owner",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Documented as We Go",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Your Repository, Your Data",
    "items": []
  }
];

const whyUsBodies = [
  "Node and TypeScript across backend and storefront means one team can follow an order from button click to database row.",
  "Every client sells products. Module boundaries get drawn around pricing, stock and fulfilment as businesses live them, not as diagrams prefer.",
  "If a hosted platform would serve your team better, we will say so in the audit and lose the build rather than sell you a codebase you cannot staff.",
  "Contribution after ad spend and cost of goods, by channel and region. Less flattering than platform dashboards, considerably more useful.",
  "Staging, migrations rehearsed, releases small. Nobody applies a Medusa upgrade to production on a Friday afternoon.",
  "Engineering, merchandising and marketing specialists coordinated by one lead who owns the number and the roadmap.",
  "Workflows, links and configuration decisions written down, so the next developer — ours or yours — is not doing archaeology.",
  "Code in your repositories, data in your database, accounts in your name. Leaving us should be an inconvenience, not an extraction."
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
    "name": "Illustrative: a B2B parts distributor",
    "sub": "Medusa 2.0 — contract pricing and quotes",
    "img": "/images/ecommerce-development-northline-desktop.webp",
    "alt": "Desktop monitor showing a B2B bulk product listing with contract pricing in a warehouse",
    "challenge": "Contract prices lived in spreadsheets, quotes travelled by email, and the web store was a retail checkout wearing a trade badge.",
    "services": "Custom pricing work, quote workflows, ERP integration and Admin extensions.",
    "strategy": "Model customer groups and price lists properly, turn quoting into a traceable workflow, and keep the storefront plain and fast.",
    "execution": "Price lists and links first, then approvals, ERP sync with retries, and training for the sales desk.",
    "result": "The kind of outcome this work aims at: quotes handled inside the system and repeat trade ordering moving online. Illustrative, not a client claim.",
    "metrics": [
      {
        "value": "Inside",
        "label": "Quotes and approvals"
      },
      {
        "value": "Live",
        "label": "ERP stock and prices"
      },
      {
        "value": "Plain",
        "label": "Fast trade storefront"
      }
    ]
  },
  {
    "name": "Illustrative: a content-led beauty brand",
    "sub": "Medusa — Next.js storefront and retention",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "challenge": "A hosted theme could not carry the routine-led shopping the marketing team kept designing, and every landing page needed a developer.",
    "services": "Headless storefront, CMS, CRO and lifecycle email.",
    "strategy": "One Medusa backend, a Next.js frontend with routine bundles and ingredient content, and events feeding email by skin concern.",
    "execution": "Storefront rebuild, bundle logic in a custom module, search, and content tooling merchandisers can drive.",
    "result": "What success looks like here: content shippable without tickets and a checkout the team can finally test. Illustrative scenario only.",
    "metrics": [
      {
        "value": "No tickets",
        "label": "To publish a page"
      },
      {
        "value": "Testable",
        "label": "Cart and checkout"
      },
      {
        "value": "Event-fed",
        "label": "Lifecycle email"
      }
    ]
  },
  {
    "name": "Illustrative: a fashion label, three markets",
    "sub": "Medusa — regions on one backend",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "challenge": "Three disconnected stores, tax and currency maintained by hand, and stock promised twice.",
    "services": "Multi-region configuration, SEO and an upgrade catch-up.",
    "strategy": "Consolidate onto one backend with sales channels, regions, tax providers and stock locations, then localise the frontends.",
    "execution": "Data migration rehearsed on staging, hreflang and redirects, feed reconciliation, monitoring.",
    "result": "The point of the exercise: a new market becomes configuration rather than a new store. Illustrative, with no invented results.",
    "metrics": [
      {
        "value": "One",
        "label": "Backend to maintain"
      },
      {
        "value": "Per market",
        "label": "Tax, currency, delivery"
      },
      {
        "value": "Rehearsed",
        "label": "Migration and redirects"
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
    <div className="med-card-head">
      <span className="med-tile med-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function MedusaAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero med-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Medusa Agency</Pill>
              <h1>Medusa Development and Trading, Run by One Team</h1>
              <p className="lead">Medusa is open-source commerce infrastructure written in Node.js and TypeScript. Since Medusa 2.0 the backend is a set of standalone modules — Product, Pricing, Inventory, Order, Cart, Promotion, Fulfillment and more — joined by links and orchestrated with workflows, with Postgres underneath and an Admin your team can extend. That architecture is genuinely liberating, and it is also a codebase somebody has to own. We own it with you, and we run the trading on top of it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row med-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Medusa audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="med-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-development-hero.webp"
                  alt="Developer editing code on a laptop screen"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="med-hero-stats">
                {heroStats.map((s) => (
                  <div className="med-hero-stat" key={s.label}>
                    <span className="med-hero-stat-icon">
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
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where Medusa 2.0 projects actually get stuck</h2>
            <p className="lead">Almost nothing that hurts a Medusa store is a missing feature. It is a v1 plugin carried into 2.0 by force, a workflow nobody can trace, or a storefront that was never given a performance budget.</p>
          </div>
          <div className="med-prob-grid">
            {problems.map((p) => (
              <article className="med-prob-card" key={p.title}>
                <span className="med-tile med-tile-orange med-tile-lg">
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
      <section className="section section-soft med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>What we build and run on Medusa</h2>
            <p className="lead">Development is only one of these eight, deliberately. A beautifully modelled Pricing module still needs feeds, search traffic and a reason for customers to return.</p>
          </div>
          <div className="med-services-grid">
            {services.map((s) => (
              <article className="med-service-card" key={s.num}>
                <p className="med-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="med-closing">Unsure whether the constraint is code or commerce? A <Link href="/contact/">Medusa audit</Link> reads the repository alongside the trading, and package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Running the Medusa Admin day to day</h2>
            <p className="lead">Sales channels, stock locations, price lists and promotions are merchandising decisions expressed as configuration. This is the weekly work of keeping them coherent.</p>
          </div>
          <div className="med-ops-grid">
            {opsCards.map((c) => (
              <article className="med-ops-card" key={c.title}>
                <Image
                  className="med-card-img"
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
          <p className="med-closing">This is our <Link href="/ecommerce-management/">eCommerce management</Link> model expressed in Medusa terms: sales channels, stock locations, price lists and workflows.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Growing a Medusa storefront after launch</h2>
            <p className="lead">A headless frontend removes the theme ceiling, so category pages can be shaped around how people actually search. Most Medusa stores never cash that cheque; this is how we do.</p>
          </div>
          <div className="med-lanes-grid">
            {lanes.map((lane) => (
              <article className="med-lane-card" key={lane.title}>
                <Image
                  className="med-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="med-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="med-lane-label-item">
                      <h4 className="med-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right med-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down med-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="med-closing">The methods behind each lane are set out under <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Medusa modules, workflows and integrations</h2>
            <p className="lead">Custom modules, module links, subscribers and workflows — plus the unglamorous parts: Redis for events and caching, scheduled jobs, migrations and a staging environment that resembles production.</p>
          </div>
          <Image
            className="med-build-img"
            src="/images/ecommerce-web-design-hero.webp"
            alt="Two people reviewing a design on a desktop screen"
            width={1920}
            height={960}
          />
          <p className="med-build-intro">Ten areas, one principle: use a Medusa module where one exists, write custom code only where the business genuinely differs, and document the boundary.</p>
          <div className="med-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="med-closing">Engineering process, review and QA are described on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section med-page med-navy">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Checkout and conversion on a Medusa frontend</h2>
            <p className="lead">Cart and checkout are your code on Medusa, which means every field, payment provider and shipping option is a decision. We test those decisions instead of inheriting them from a starter template.</p>
          </div>
          <div className="med-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="med-journey-item">
                <h4 className="med-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right med-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="med-conv-grid">
            {conversionCards.map((c) => (
              <article className="med-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list med-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="med-closing med-closing-navy">Because cart and checkout are your code, changes can be tested properly rather than worked around. The method is on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>The services around your Medusa backend</h2>
            <p className="lead">Search, email, reviews and your ERP connect through modules, providers and APIs. Fewer, well-chosen connections beat a wall of half-maintained ones.</p>
          </div>
          <div className="med-stack-grid">
            {stackCards.map((c) => (
              <article className="med-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="med-closing">We start with an inventory of modules, providers and custom code, so consolidation decisions rest on what is actually running — not on a launch diagram.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From Medusa audit to a shipping roadmap</h2>
            <p className="lead">No discovery theatre. We read the repository, the Admin and the analytics first, then sequence work by what is costing you orders.</p>
          </div>
          <div className="med-steps-grid">
            {steps.map((s) => (
              <article className="med-step-card" key={s.num}>
                <p className="med-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="med-closing">Codebase, catalogue, traffic and conversion are audited together, because on Medusa a workflow or a price list can cap a channel as surely as thin traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Pick the Medusa work by the bottleneck</h2>
            <p className="lead">Tell us the constraint — an upgrade you are afraid of, a market you cannot open, a checkout that leaks — and we will scope the smallest engagement that removes it.</p>
          </div>
          <div className="med-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`med-compare-row${i % 2 === 1 ? " med-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why merchants hand us their Medusa codebase</h2>
            <p className="lead">TypeScript commerce, merchandised by people who also read the P&amp;L. Each claim below is one you can test in a first call.</p>
          </div>
          <div className="med-why-grid">
            {whyUs.map((w, i) => (
              <article className="med-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Medusa scenarios: what the work looks like</h2>
            <p className="lead">Illustrative scenarios, labelled as such. They show the shape of a Medusa engagement — the diagnosis, the modules touched, the trade-offs — not promised numbers.</p>
          </div>
          <div className="med-case-grid">
            {cases.map((c) => (
              <article className="med-case-card" key={c.name}>
                <Image
                  className="med-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="med-case-sub">{c.sub}</p>
                <div>
                  <p className="med-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="med-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="med-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="med-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="med-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="med-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="med-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row med-case-btns">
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
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Medusa development, migration and cost FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Medusa conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section med-page final-cta-blue med-cta">
        <div className="container">
          <h2>Get a straight read on your Medusa build</h2>
          <p className="lead">Send us the repository and the storefront URL. We will come back with the version position, the risky customisations, the trading gaps and the two fixes we would make first, whether you hire us or not.</p>
          <div className="btn-row med-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Medusa audit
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
