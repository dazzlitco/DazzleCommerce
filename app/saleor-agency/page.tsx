import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Saleor Agency | GraphQL Commerce Management, SEO & Growth",
  description: "Saleor agency for GraphQL-native commerce: Python and Django development, Saleor Cloud, channels, migration, SEO and store management.",
  alternates: { canonical: "https://dazzlecommerce.com/saleor-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/saleor-agency/",
    siteName: "Dazzle Commerce",
    title: "Saleor Agency | GraphQL Commerce Management, SEO & Growth",
    description: "Saleor agency for GraphQL-native commerce: Python and Django development, Saleor Cloud, channels, migration, SEO and store management.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saleor Agency | GraphQL Commerce Management, SEO & Growth",
    description: "Saleor agency for GraphQL-native commerce: Python and Django development, Saleor Cloud, channels, migration, SEO and store management.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does a Saleor build cost?",
    "a": "Saleor itself is open source; Saleor Cloud is a subscription, and self-hosting swaps that fee for infrastructure and operations you staff. The larger cost is usually engineering — storefront, apps, integrations and upgrades — plus the trading work after launch. We scope in writing before quoting, because a single-channel store and a multi-brand programme share almost no numbers."
  },
  {
    "q": "Saleor Cloud or self-hosted Saleor?",
    "a": "Cloud gives you managed hosting, upgrades and environments, which suits teams who would rather spend engineering time on the storefront. Self-hosting suits strict data, infrastructure or customisation requirements, and asks you to run Django, Postgres, Redis and workers properly. We operate both and will argue the case either way."
  },
  {
    "q": "Can you migrate us to Saleor?",
    "a": "Yes. The careful part is the model: product types and attributes, variants, channels with their own pricing and availability, warehouses, customers and order history, then URLs and redirects. Imports are rehearsed against a staging environment before anyone touches production."
  },
  {
    "q": "Can you migrate us away from Saleor?",
    "a": "Yes, and occasionally that is the right advice. If the team that justified a GraphQL platform has moved on, a hosted store may serve you better. We export cleanly through the API and protect rankings on the way out."
  },
  {
    "q": "Do we need Python developers in-house?",
    "a": "Not necessarily, if you stay close to the core and extend through apps and webhooks — much of that work can be TypeScript. Fork the Django core, though, and you have hired yourself a Python maintenance obligation. We design to avoid that."
  },
  {
    "q": "Is Saleor good for multi-country or multi-brand selling?",
    "a": "Channels are one of its strongest ideas: separate currency, pricing, availability, language and fulfilment per market or brand over one catalogue and one Dashboard. The work is governing that catalogue so channels stay a feature rather than a copying exercise."
  },
  {
    "q": "What storefront should we use with Saleor?",
    "a": "Saleor ships no theme. Its Next.js storefront is a sensible starting point; bespoke frontends make sense for content-heavy, app-like or multi-frontend ambitions. We will tell you which you are actually in."
  },
  {
    "q": "Who owns the store and the data?",
    "a": "You do — code, database or Cloud project, domain, ad and email accounts. We work under our own logins and document apps, webhooks and configuration so handover is a folder, not a negotiation."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-diagram-project",
    "value": "GraphQL",
    "label": "One API for everything"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Python",
    "label": "Django core, open source"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "Channels",
    "label": "Markets and brands, one catalogue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "Cloud",
    "label": "Managed, or host it yourself"
  }
];

const heroChecks = [
  "Product types, attributes and channels modelled once, properly, instead of copied per market until nobody trusts the catalogue",
  "Extensions built as apps and webhooks, so Saleor upgrades remain an event rather than a project",
  "Storefront, SEO, feeds and retention handled by the team that can also read the schema"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "A forked Django core",
    "body": "One urgent change made inside Saleor itself, and every upgrade since has been a merge conflict with a deadline."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Product types by accretion",
    "body": "Attributes added per campaign until filtering, feeds and the Dashboard all tell different stories."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Channels copied, not designed",
    "body": "Five markets, five near-identical catalogues, and a price change that takes an afternoon and still misses one."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Webhooks failing politely",
    "body": "Order events dropping into an unmonitored queue while the ERP and the store quietly diverge."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "GraphQL queries that fetch the world",
    "body": "Storefront pages requesting fields nobody renders, then blaming the backend for being slow."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Checkout as an afterthought",
    "body": "Address, shipping and payment steps assembled from examples, with local payment methods missing where they matter."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Tax and payments left vague",
    "body": "No clear owner for the tax app, payment app or the rules per channel, until finance asks a hard question."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Warehouses that lie",
    "body": "Stock allocated across warehouses and channels in ways the storefront cannot honestly promise."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Metadata as a junk drawer",
    "body": "Business logic hidden in public and private metadata, undocumented and load-bearing."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "No SEO because there is no plugin",
    "body": "Sitemaps, canonicals, hreflang and schema assumed rather than built into the frontend."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Dashboard access without governance",
    "body": "Everyone an admin, no staff permissions worth the name, and no audit trail when prices change."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Launch team gone, knowledge with them",
    "body": "The agency that built the apps has left, and the webhooks are now folklore."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Saleor Store Management",
    "href": "/ecommerce-management/",
    "body": "Products, channels, warehouses, vouchers and orders tended weekly, with changes you can audit."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Saleor Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Campaigns per channel and language, planned with the frontend capacity to actually land them."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Saleor SEO",
    "href": "/ecommerce-seo/",
    "body": "Rendering, structured data, hreflang and category content engineered into the storefront."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Saleor PPC and Feeds",
    "href": "/ecommerce-ppc/",
    "body": "Channel-aware product feeds for Google and Meta, priced and stocked from the API, not a spreadsheet."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Saleor CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Search, product page and checkout experiments shipped in your frontend on a short cycle."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Saleor Retention",
    "href": "/email-retention-marketing/",
    "body": "Customer and order webhooks feeding email and SMS by segment, channel and language."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Saleor Development",
    "href": "/ecommerce-development/",
    "body": "Apps, webhooks, payment and tax integrations, upgrades, and un-forking cores that should never have been forked."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Saleor Content and Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Product storytelling and landing pages with CMS tooling your merchandisers can drive."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue Governance",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing a candle and home fragrance category page grid",
    "items": [
      "Product types and attributes with an owner and a naming convention",
      "Variants, media and digital content kept complete per channel",
      "Categories, collections and cross-sells merchandised deliberately",
      "Attribute values checked before they reach filters and feeds"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Channels and Pricing",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "items": [
      "Currency, pricing and availability set per channel, on purpose",
      "Vouchers, promotions and gift cards tested before they go live",
      "Tax configuration and shipping zones reviewed when markets change"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders and Warehouses",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes and packaging supplies stacked in a warehouse",
    "items": [
      "Order, payment and fulfilment states watched, webhooks included",
      "Warehouse allocation and delivery promises kept honest",
      "Returns, refunds and failed payments handled as a daily exception list"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting per Channel",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing a cohort retention dashboard with repeat purchase data",
    "items": [
      "Revenue and margin by channel, category and product",
      "Conversion and repeat rate, reconciled to Saleor orders",
      "A short list of next moves, ranked by impact and effort"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Channels",
      "Feeds",
      "Guides"
    ],
    "title": "Be Found in Each Market",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing search results for a gardening guide on a wooden desk",
    "body": "Localised category and guide pages per channel, with hreflang and schema built in — the dividend a headless frontend is supposed to pay."
  },
  {
    "labels": [
      "Search",
      "CRO",
      "Checkout"
    ],
    "title": "Make the API Feel Effortless",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing a furniture storefront homepage on a styled desk",
    "body": "Lean GraphQL queries, fast filtering and a checkout rendered around how each market pays and takes delivery."
  },
  {
    "labels": [
      "Webhooks",
      "Email",
      "SMS"
    ],
    "title": "Turn Events into Orders",
    "img": "/images/ret-email.webp",
    "alt": "Close-up of a smartphone showing an email inbox, where lifecycle marketing actually lands",
    "body": "Order and customer events flowing into lifecycle marketing, so the second purchase does not need a second click bought."
  }
];

const buildItemsA = [
  "Saleor implementations on Saleor Cloud or your own infrastructure",
  "Storefronts in Next.js, from Saleor's starter to fully bespoke",
  "Channel architecture for countries, brands and B2B",
  "Apps for payments, tax, search, reviews and fulfilment",
  "Webhook pipelines with retries, signing and alerting"
];

const buildItemsB = [
  "ERP, PIM, WMS and CRM integrations through the GraphQL API",
  "Un-forking and upgrade programmes for inherited codebases",
  "Query and caching performance work, frontend and backend",
  "Staff permissions, environments and release discipline",
  "Monitoring for the API, workers, webhooks and storefront"
];

const journeyLabels = [
  "Search",
  "Category",
  "Product",
  "Checkout",
  "Payment",
  "Repeat"
];

const conversionCards = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and categories per channel",
      "Filters driven by governed attributes",
      "Search that understands model numbers and misspellings"
    ]
  },
  {
    "title": "Product Detail",
    "items": [
      "Variant availability by warehouse, stated plainly",
      "Channel pricing and promotions without arithmetic for the customer",
      "Delivery, returns and reviews beside the buy button"
    ]
  },
  {
    "title": "Basket and Address",
    "items": [
      "Checkout object kept tidy as items and vouchers change",
      "Address forms that match the country they are in",
      "Shipping options priced before the final step"
    ]
  },
  {
    "title": "Payment and Proof",
    "items": [
      "Local payment apps, wallets and invoicing where expected",
      "Experiments with a hypothesis, a sample and a stop rule",
      "Releases monitored against conversion, not just errors"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Payments and Tax",
    "items": [
      "Stripe, Adyen and local payment apps",
      "Tax calculation apps per market",
      "Fraud and invoicing"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Discovery",
    "items": [
      "Algolia or similar search",
      "Reviews and questions",
      "Recommendations"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Marketing",
    "items": [
      "Email and SMS from webhooks",
      "Feeds for Google and Meta",
      "Loyalty and referrals"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Operations",
    "items": [
      "ERP, PIM and warehouse systems",
      "Carriers and returns",
      "Accounting reconciliation"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Measurement",
    "items": [
      "Server-side events and consent",
      "Dashboards per channel",
      "Error, webhook and uptime alerts"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Query First",
    "body": "Schema, channels, product types, apps, webhooks and analytics examined before opinions are offered. You keep the audit."
  },
  {
    "num": "02",
    "title": "Find the Drag",
    "body": "Upgrade debt, catalogue sprawl, slow queries or thin traffic — sized in orders, not adjectives."
  },
  {
    "num": "03",
    "title": "Plan in Channels",
    "body": "A roadmap per market and brand, ninety days detailed, engineering and trading on one board."
  },
  {
    "num": "04",
    "title": "Release Small",
    "body": "Apps, storefront and campaign changes in small, reviewed releases with a way back."
  },
  {
    "num": "05",
    "title": "Report per Channel",
    "body": "What moved, what did not, and what we are changing — reconciled to Saleor, not ad platforms alone."
  },
  {
    "num": "06",
    "title": "Add Markets Calmly",
    "body": "New channels once catalogue governance can carry them without copy-and-paste."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Saleor",
    "fit": "Cloud or self-hosted, channel design, storefront and apps, phased to a tradable core."
  },
  {
    "goal": "Move to Saleor Cloud",
    "fit": "Environment, data and app migration with the operational burden handed over properly."
  },
  {
    "goal": "Un-fork the core",
    "fit": "Customisations moved into apps, webhooks and metadata so upgrades become routine."
  },
  {
    "goal": "Open new countries",
    "fit": "Channels with local currency, tax, payments, language and SEO from the start."
  },
  {
    "goal": "Run several brands",
    "fit": "One catalogue and Dashboard, separate channels and storefronts where brands need them."
  },
  {
    "goal": "Speed up the storefront",
    "fit": "Query diets, caching, media and rendering measured on real devices."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Technical SEO plus category and guide content per channel."
  },
  {
    "goal": "Outsource the whole operation",
    "fit": "Development, merchandising and marketing with one owner and one forecast."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "We Respect the Core",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Catalogue People",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Honest About Fit",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Channels Are a Strategy",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Webhooks With Alarms",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Marketers Who Read Schemas",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Upgrades Kept Boring",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Documentation, Not Folklore",
    "items": []
  }
];

const whyUsBodies = [
  "Extensions live in apps and webhooks, where Saleor wants them. Your future upgrades stay upgrades.",
  "Product types and attributes get governed like the commercial asset they are, because filters, feeds and SEO all inherit them.",
  "If Shopify or Medusa fits your team better, the audit will say so. We would rather lose a build than staff a mismatch.",
  "Markets and brands designed as channels with pricing and fulfilment logic, not cloned stores with flags on them.",
  "Event pipelines are monitored, retried and alerted. Silent divergence between store and ERP is a choice, and we decline it.",
  "The people planning campaigns know what a channel can and cannot do, so briefs arrive buildable.",
  "Staging environments, rehearsed migrations and small releases. Drama is for competitors.",
  "Apps, webhooks, metadata and configuration written down as we go, in your repositories and your accounts."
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
    "name": "Illustrative: a multi-brand retailer",
    "sub": "Saleor — channels over one catalogue",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "challenge": "Three brands, three stores, one warehouse, and a product update process held together by spreadsheets.",
    "services": "Channel architecture, catalogue governance and storefront work.",
    "strategy": "One governed catalogue, a channel per brand with its own pricing and availability, frontends that share components but not identity.",
    "execution": "Product-type clean-up, channel build, warehouse rules and Dashboard permissions.",
    "result": "What this is meant to buy: one place to change a product, three shops that still feel like themselves. Illustrative, not a client result.",
    "metrics": [
      {
        "value": "One",
        "label": "Catalogue to govern"
      },
      {
        "value": "Per brand",
        "label": "Price and availability"
      },
      {
        "value": "Shared",
        "label": "Warehouse and team"
      }
    ]
  },
  {
    "name": "Illustrative: an inherited fork",
    "sub": "Saleor — un-forking and upgrades",
    "img": "/images/b2b-hero.webp",
    "alt": "A forklift moving pallets through a distribution warehouse",
    "challenge": "A Django core modified under deadline pressure, upgrades skipped for two years, webhooks nobody could explain.",
    "services": "Code audit, apps, webhook rebuild and an upgrade programme.",
    "strategy": "Move each customisation to an app, a webhook or documented metadata, then climb versions on staging.",
    "execution": "Inventory first, then small extractions with tests, monitoring and a rehearsed cutover.",
    "result": "The prize is unglamorous: upgrades that take days and a team that stops fearing releases. Illustrative scenario only.",
    "metrics": [
      {
        "value": "Outside",
        "label": "Custom logic, in apps"
      },
      {
        "value": "Current",
        "label": "Version position"
      },
      {
        "value": "Watched",
        "label": "Webhooks and workers"
      }
    ]
  },
  {
    "name": "Illustrative: a B2C brand going abroad",
    "sub": "Saleor Cloud — new channels, local payments",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "challenge": "A strong home market and international orders handled by apology: wrong currency, vague tax, slow delivery promises.",
    "services": "Saleor Cloud channels, tax and payment apps, localised SEO.",
    "strategy": "Add channels market by market, each with its currency, tax setup, payment methods and content, rather than translating the home store.",
    "execution": "Channel configuration, hreflang and feeds, carrier rules and launch monitoring.",
    "result": "Expansion as configuration and content, not a new platform each time. Illustrative, with no invented numbers.",
    "metrics": [
      {
        "value": "Per market",
        "label": "Currency and tax"
      },
      {
        "value": "Local",
        "label": "Payments and delivery"
      },
      {
        "value": "Managed",
        "label": "Hosting and upgrades"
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
    <div className="slr-card-head">
      <span className="slr-tile slr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SaleorAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero slr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Saleor Agency</Pill>
              <h1>Saleor, Without Pretending GraphQL Runs the Shop for You</h1>
              <p className="lead">Saleor is the open-source, GraphQL-native commerce platform built on Python and Django: one API for storefront, Dashboard and integrations, channels for each market or brand, and a headless frontend that is entirely yours. Run it on Saleor Cloud or host it yourself. Either way, somebody still has to model product types, mind the channels and make the storefront sell. That is the job we take.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row slr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Saleor audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="slr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-web-design-hero.webp"
                  alt="Two people reviewing a design on a desktop screen"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="slr-hero-stats">
                {heroStats.map((s) => (
                  <div className="slr-hero-stat" key={s.label}>
                    <span className="slr-hero-stat-icon">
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
      <section className="section slr-page">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>The Saleor problems behind the elegant API</h2>
            <p className="lead">Saleor rarely fails loudly. It drifts — attributes nobody governs, channels copied instead of designed, webhooks failing into a log no one opens.</p>
          </div>
          <div className="slr-prob-grid">
            {problems.map((p) => (
              <article className="slr-prob-card" key={p.title}>
                <span className="slr-tile slr-tile-orange slr-tile-lg">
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
      <section className="section section-soft slr-page">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Saleor work we take on, end to end</h2>
            <p className="lead">Eight disciplines, one backlog. On Saleor the boundary between a merchandising request and a GraphQL query is thin, so we keep both in the same room.</p>
          </div>
          <div className="slr-services-grid">
            {services.map((s) => (
              <article className="slr-service-card" key={s.num}>
                <p className="slr-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="slr-closing">If you cannot tell whether channels, catalogue or storefront is the drag, a <Link href="/contact/">Saleor audit</Link> will. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft slr-page">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Channels, catalogues and the Saleor Dashboard</h2>
            <p className="lead">The Dashboard is good; the discipline around it is usually the missing piece. This is the weekly care of products, channels, warehouses and orders.</p>
          </div>
          <div className="slr-ops-grid">
            {opsCards.map((c) => (
              <article className="slr-ops-card" key={c.title}>
                <Image
                  className="slr-card-img"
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
          <p className="slr-closing">Our <Link href="/ecommerce-management/">eCommerce management</Link> discipline, applied to Saleor channels, warehouses, vouchers and the Dashboard.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section slr-page">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Demand generation for a Saleor storefront</h2>
            <p className="lead">Because the frontend is yours, search and campaign pages can be built around demand rather than a theme. We make sure that freedom gets used.</p>
          </div>
          <div className="slr-lanes-grid">
            {lanes.map((lane) => (
              <article className="slr-lane-card" key={lane.title}>
                <Image
                  className="slr-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="slr-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="slr-lane-label-item">
                      <h4 className="slr-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right slr-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down slr-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="slr-closing">Read the underlying methods under <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft slr-page">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Extending Saleor with apps and webhooks</h2>
            <p className="lead">Saleor asks you to extend it from outside — apps, webhooks, metadata and the API — rather than forking the core. Done well, upgrades stay boring. Done badly, you own a private fork.</p>
          </div>
          <Image
            className="slr-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Developer editing code on a laptop screen"
            width={1920}
            height={960}
          />
          <p className="slr-build-intro">Ten areas, with one rule throughout: extend Saleor through apps, webhooks and the API, and leave the Django core alone so upgrades stay routine.</p>
          <div className="slr-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="slr-closing">How we engineer, review and test is covered on the <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section slr-page slr-navy">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>From product query to paid checkout</h2>
            <p className="lead">Checkout in Saleor is an API object your frontend renders. Every step, address form and payment app is therefore testable, and every shortcut is visible to customers.</p>
          </div>
          <div className="slr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="slr-journey-item">
                <h4 className="slr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right slr-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="slr-conv-grid">
            {conversionCards.map((c) => (
              <article className="slr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list slr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="slr-closing slr-closing-navy">A GraphQL checkout rewards measurement: every step can be instrumented and tested, using the approach on our <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section slr-page">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Payments, tax, search and the rest of the stack</h2>
            <p className="lead">Stripe or Adyen for payments, a tax app, search, email, ERP: Saleor's app model makes the stack explicit. We keep it short and monitored.</p>
          </div>
          <div className="slr-stack-grid">
            {stackCards.map((c) => (
              <article className="slr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="slr-closing">An app and webhook inventory comes first. What is monitored, what is retrying and what nobody owns should be known before new integrations are added.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft slr-page">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How a Saleor engagement unfolds</h2>
            <p className="lead">We start by querying the thing — schema, channels, catalogue quality and analytics — before recommending a programme of work.</p>
          </div>
          <div className="slr-steps-grid">
            {steps.map((s) => (
              <article className="slr-step-card" key={s.num}>
                <p className="slr-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="slr-closing">Schema, channels, product types, traffic and conversion in one audit — on Saleor, catalogue governance and marketing performance are the same conversation.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section slr-page">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Matching Saleor work to the quarter you are in</h2>
            <p className="lead">Some quarters need an upgrade, some need traffic, some need a channel for a new country. Start where the money is actually stuck.</p>
          </div>
          <div className="slr-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`slr-compare-row${i % 2 === 1 ? " slr-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft slr-page">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Reasons merchants stay with us on Saleor</h2>
            <p className="lead">Python engineers who read conversion reports, and marketers who know what a product type is. That overlap is the whole pitch.</p>
          </div>
          <div className="slr-why-grid">
            {whyUs.map((w, i) => (
              <article className="slr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section slr-page">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Saleor in practice: three illustrative builds</h2>
            <p className="lead">Illustrative scenarios, clearly labelled — the decisions a Saleor project forces and how we would work through them, without fabricated percentages.</p>
          </div>
          <div className="slr-case-grid">
            {cases.map((c) => (
              <article className="slr-case-card" key={c.name}>
                <Image
                  className="slr-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="slr-case-sub">{c.sub}</p>
                <div>
                  <p className="slr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="slr-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="slr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="slr-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="slr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="slr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="slr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row slr-case-btns">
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
      <section className="section slr-page">
        <div className="container">
          <div className="slr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Saleor Cloud, migration and cost questions</h2>
            <p className="lead">
              Eight questions that come up in most Saleor conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section slr-page final-cta-blue slr-cta">
        <div className="container">
          <h2>Before you commit to Saleor, talk to us</h2>
          <p className="lead">Bring us the GraphQL endpoint, the storefront and the awkward questions. We will tell you whether Saleor, Saleor Cloud or something simpler fits, and what the first two fixes should be.</p>
          <div className="btn-row slr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Saleor audit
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
