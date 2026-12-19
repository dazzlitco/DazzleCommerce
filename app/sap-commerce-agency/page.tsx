import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "SAP Commerce Agency | Commerce Cloud & B2B Experts",
  description: "SAP Commerce Cloud agency: S/4HANA integrations, B2B accounts, catalogs, Spartacus storefronts, upgrades, costs and enterprise trading.",
  alternates: { canonical: "https://dazzlecommerce.com/sap-commerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/sap-commerce-agency/",
    siteName: "Dazzle Commerce",
    title: "SAP Commerce Agency | Commerce Cloud & B2B Experts",
    description: "SAP Commerce Cloud agency: S/4HANA integrations, B2B accounts, catalogs, Spartacus storefronts, upgrades, costs and enterprise trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP Commerce Agency | Commerce Cloud & B2B Experts",
    description: "SAP Commerce Cloud agency: S/4HANA integrations, B2B accounts, catalogs, Spartacus storefronts, upgrades, costs and enterprise trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to start with SAP Commerce Cloud?",
    "a": "Not with a theme. Start with the operating model: which catalogs, countries, B2B accounts, price lists and SAP systems must agree, then licence, implementation partner scope, storefront route and a phased launch. If that sentence sounds heavy, SAP Commerce may be more platform than you need — and we will say so before a contract."
  },
  {
    "q": "Who is SAP Commerce actually for?",
    "a": "Enterprises and complex distributors, often already running SAP ERP or S/4HANA, with B2B and B2C together, contract pricing, account hierarchies, many markets or deep catalogs. A single-country store with simple pricing is usually better served elsewhere."
  },
  {
    "q": "What does SAP Commerce cost?",
    "a": "Custom enterprise terms: cloud subscription, implementation, Spartacus or composable storefront work, integrations, testing, training and the team to run it. There is no honest public price list to copy here; we scope total programme cost against complexity and revenue, including the upgrades people forget."
  },
  {
    "q": "Hybris on-premise or Commerce Cloud?",
    "a": "Support horizons and infrastructure burden point most estates cloudward, but migration should audit every extension first. Some custom code encodes real advantage; some encodes a 2016 workaround nobody dares touch."
  },
  {
    "q": "SAP Commerce, Adobe Commerce or Spryker?",
    "a": "SAP earns its keep inside an SAP estate with account and catalog complexity. Adobe suits suite-minded retailers; Spryker and composable routes suit teams wanting modular control. The ERP in the building often decides more than the demo."
  },
  {
    "q": "Can merchandisers work without developers?",
    "a": "They should. Backoffice, SmartEdit and promotion tooling exist so campaigns do not queue behind a release train — if roles, workflows and catalog modelling were set up for traders rather than consultants."
  },
  {
    "q": "How long does implementation take?",
    "a": "Months for serious scope, phased so a core catalog and market trade while accounts, integrations and further countries follow. Anyone promising enterprise B2B in weeks is selling the demo."
  },
  {
    "q": "Who owns data and extensions?",
    "a": "You own your data, content and bespoke work subject to your SAP and partner contracts. We document extensions and integrations so ownership is practical, not merely legal."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-building",
    "value": "S/4HANA",
    "label": "ERP in the building"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "B2B + B2C",
    "label": "Accounts and consumers"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "Backoffice",
    "label": "Catalogs and price lists"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "Cloud",
    "label": "Upgrades, not archaeology"
  }
];

const heroChecks = [
  "Contract pricing, account hierarchies and approvals modelled before storefront pixels, because B2B buyers notice wrong prices first",
  "Extension inventory with owners and upgrade consequences — no custom code treated as sacred because nobody remembers it",
  "Trading reported by account, catalog and market, so enterprise flexibility is judged on orders rather than architecture"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Licence renewed on habit",
    "body": "Cloud contract paid while traders use a fraction of what it funds."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Extensions nobody can explain",
    "body": "Custom code from three partners, feared at every upgrade."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Upgrades postponed for years",
    "body": "Version debt compounding behind security and feature promises."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Storefront ageing in public",
    "body": "Spartacus or accelerator frontend slower than simpler rivals."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Approvals half-configured",
    "body": "Budgets, cost centres and quote flows demoed, never finished."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Merchandisers queueing for IT",
    "body": "Promotions waiting on releases while competitors trade."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "SEO lost in migration",
    "body": "Canonicals, hreflang and category content dropped in the rebuild."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "ERP price, storefront price",
    "body": "Contract terms in S/4HANA, list prices online, buyers phoning instead."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Catalogs drifting by market",
    "body": "Taxonomy and attributes diverging country by country."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Inventory disagreeing politely",
    "body": "ERP, warehouse and commerce each certain, none matching."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Integration spaghetti",
    "body": "Middleware, batches and point links failing without a trace."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Three vendors, no owner",
    "body": "Integrator, agency and internal team each holding a slice."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "SAP Commerce Trading Management",
    "href": "/ecommerce-management/",
    "body": "Catalogs, price lists, accounts and promotions run weekly across markets."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Enterprise Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Search, paid, content and lifecycle planned per catalog and account segment."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "SAP Storefront SEO",
    "href": "/ecommerce-seo/",
    "body": "Rendering, canonicals, hreflang and structured data for deep catalogs."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Feeds and Paid Media",
    "href": "/ecommerce-ppc/",
    "body": "Shopping and search fed by maintained catalog data, not exports of hope."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "B2B and B2C CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Account buying, approvals, cart and checkout tested with real roles."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Account Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle by segment, reorder and quote follow-up."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Extensions, Upgrades and Integrations",
    "href": "/ecommerce-development/",
    "body": "Storefront, APIs, S/4HANA, PIM, OMS and cloud migration."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Catalog Content and Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Product and category content at enterprise scale, localised properly."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogs and classification",
    "img": "/images/aus-ind-beauty.webp",
    "alt": "Shelves of blue and white skincare products in a bright store",
    "items": [
      "Products, variants and bundles per catalog version",
      "Taxonomy and attributes governed across markets",
      "Merchandising rules traders can change",
      "Media and document quality for technical lines"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Accounts and pricing",
    "img": "/images/ecommerce-audit-hero.webp",
    "alt": "Senior strategists reviewing eCommerce performance charts during an audit session",
    "items": [
      "Contract price lists and promotions by account",
      "Hierarchies, budgets, approvals and quotes",
      "SmartEdit content in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders and fulfilment",
    "img": "/images/ecommerce-web-design-basket-checkout.webp",
    "alt": "Laptop and phone showing an ecommerce checkout beside a cup of coffee",
    "items": [
      "Order, quote and payment status against ERP",
      "Delivery promises by warehouse and market",
      "Returns and exceptions with owners"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Enterprise reporting",
    "img": "/images/our-technology-stack-analytics.webp",
    "alt": "Analytics workspace showing eCommerce performance charts",
    "items": [
      "Revenue by account, catalog and country",
      "Conversion and repeat by segment",
      "Extension and upgrade risk beside trading"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "Technical SEO",
      "Catalog feeds",
      "Account campaigns",
      "Content"
    ],
    "title": "Demand from deep catalogs",
    "img": "/images/artcat-hero.webp",
    "alt": "Laptop showing a search engine results page used to research category page demand",
    "body": "Long-tail technical and category search that simple platforms cannot structure — rendered, canonicalised and localised per market."
  },
  {
    "labels": [
      "Account UX",
      "Approvals",
      "Checkout"
    ],
    "title": "Buying without phoning",
    "img": "/images/crg-hero.webp",
    "alt": "Shopper entering card details at an online store checkout, the step where most eCommerce conversion is lost",
    "body": "Contract price visible, budgets clear, quotes and approvals that finish online instead of in email."
  },
  {
    "labels": [
      "Reorder",
      "Lifecycle",
      "Segments"
    ],
    "title": "Repeat accounts",
    "img": "/images/tlv-hero.webp",
    "alt": "Returning customer shopping online at home, the repeat purchase a retention curve is built from",
    "body": "Replenishment, quote follow-up and segment lifecycle, because enterprise maths lives in the second hundred orders."
  }
];

const buildItemsA = [
  "Commerce Cloud implementation scoped by catalog, account and market",
  "Spartacus or headless storefront with performance and SEO budgets",
  "Multi-catalog, currency, tax and language configuration",
  "Hybris-to-cloud migration with extension triage",
  "Backoffice and SmartEdit set up for traders"
];

const buildItemsB = [
  "B2B hierarchies, budgets, approvals and quote flows",
  "Extensions only where standard SAP genuinely falls short",
  "S/4HANA, PIM, OMS, CRM, payment and tax integrations",
  "Core Web Vitals work on real catalog pages",
  "Upgrade cadence, staging, monitoring and rollback"
];

const journeyLabels = ["Catalog search", "Account price", "Product and documents", "Cart and budget", "Approval", "ERP order"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Finding the part",
    "items": [
      "Faceting that survives deep catalogs",
      "Part numbers and supersessions searchable",
      "Category content per market"
    ]
  },
  {
    "title": "Product confidence",
    "items": [
      "Contract price and stock by account",
      "Documents, compatibility and delivery",
      "Terms without a phone call"
    ]
  },
  {
    "title": "Cart and budget",
    "items": [
      "Cost centres and budget warnings",
      "Bundles and required accessories",
      "Quote request where buying needs it"
    ]
  },
  {
    "title": "Approval and checkout",
    "items": [
      "Approvers who can act on mobile",
      "Testing by role, not guest checkout",
      "Rollout per catalog with monitoring"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Marketing systems",
    "items": [
      "Lifecycle and account campaigns",
      "Reviews and technical content",
      "Promotions governed in Backoffice"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Analytics",
    "items": [
      "Server-side events and consent",
      "Account and catalog dashboards",
      "ERP-reconciled revenue"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "OMS and warehouse truth",
      "Carriers and delivery promises",
      "Returns and service parts"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Experience",
    "items": [
      "Search and personalisation",
      "Recommendations by account",
      "Support and document libraries"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "SAP estate",
    "items": [
      "S/4HANA and Customer Data",
      "PIM, OMS and CRM",
      "Finance and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Estate audit",
    "body": "Catalogs, accounts, extensions, version, integrations and trading. The document is yours either way."
  },
  {
    "num": "02",
    "title": "Size the constraint",
    "body": "Wrong prices, slow storefront or upgrade debt ranked by revenue at risk."
  },
  {
    "num": "03",
    "title": "Programme plan",
    "body": "Phased markets and accounts, ninety days detailed, owners named."
  },
  {
    "num": "04",
    "title": "Build on staging",
    "body": "Extensions, integrations and storefront through environments, never live Fridays."
  },
  {
    "num": "05",
    "title": "Trade and measure",
    "body": "Account adoption, conversion and margin by catalog monthly."
  },
  {
    "num": "06",
    "title": "Extend the estate",
    "body": "New markets or segments once the core is boringly stable."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Implement Commerce Cloud",
    "fit": "Operating model, catalogs, accounts and phased launch."
  },
  {
    "goal": "Leave Hybris on-premise",
    "fit": "Extension triage, cloud migration and rankings protection."
  },
  {
    "goal": "Make B2B buy online",
    "fit": "Contract pricing, approvals and reorder that work."
  },
  {
    "goal": "Win technical search",
    "fit": "Rendering, taxonomy and localised category depth."
  },
  {
    "goal": "Free the merchandisers",
    "fit": "Backoffice and SmartEdit workflows traders own."
  },
  {
    "goal": "Catch up upgrades",
    "fit": "Extension consolidation on staging first."
  },
  {
    "goal": "Reconcile ERP and store",
    "fit": "Prices, stock and orders agreeing daily."
  },
  {
    "goal": "Add markets safely",
    "fit": "Catalog, tax and language without cloning chaos."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "ERP-aware traders",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Extension sceptics",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Account-first CRO",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Catalog governors",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Upgrade discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Honest fit advice",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "One programme owner",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Reconciled reporting",
    "items": []
  }
];

const whyUsBodies = [
  "We start with S/4HANA prices and account terms, not homepage banners.",
  "Every custom extension must justify its upgrade cost.",
  "Guests are easy; approvers with budgets are the real checkout.",
  "Taxonomy governed across markets before it drifts.",
  "Staging, version control and rollback as routine.",
  "If SAP is too much platform, we recommend simpler.",
  "Integrator, marketing and trading under one lead.",
  "Commerce, analytics and ERP numbers reconciled."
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
    "name": "Illustrative: Industrial distributor",
    "sub": "SAP Commerce — B2B accounts",
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "challenge": "Contract pricing lived in ERP while the storefront showed list prices, so buyers phoned.",
    "services": "B2B configuration and integrations.",
    "strategy": "Reconcile prices, finish approvals, onboard accounts by segment.",
    "execution": "Price integration, hierarchy and budget setup, buyer training.",
    "result": "Illustrative aim: orders online because prices can be trusted.",
    "metrics": [
      {
        "value": "Trusted",
        "label": "Contract prices"
      },
      {
        "value": "Online",
        "label": "Approvals"
      },
      {
        "value": "Synced",
        "label": "ERP orders"
      }
    ]
  },
  {
    "name": "Illustrative: Multi-market retailer",
    "sub": "SAP Commerce — B2C catalogs",
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "challenge": "Elegant storefront, category pages invisible to search in every language.",
    "services": "Storefront SEO and content.",
    "strategy": "Fix rendering and hreflang, then localise category depth.",
    "execution": "Metadata, sitemaps, performance budgets and content programme.",
    "result": "Illustrative aim: deep catalogs earning long-tail demand.",
    "metrics": [
      {
        "value": "Rendered",
        "label": "Categories"
      },
      {
        "value": "Localised",
        "label": "Markets"
      },
      {
        "value": "Faster",
        "label": "Storefront"
      }
    ]
  },
  {
    "name": "Illustrative: Tools manufacturer",
    "sub": "SAP Commerce — extension debt",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "challenge": "Years of custom extensions, upgrades feared, promotions queueing for releases.",
    "services": "Development and trading enablement.",
    "strategy": "Triage extensions, upgrade on staging, hand Backoffice to traders.",
    "execution": "Consolidation, staged upgrades, promotion workflows.",
    "result": "Illustrative aim: campaigns in days and a platform that can move.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Extensions"
      },
      {
        "value": "Current",
        "label": "Version"
      },
      {
        "value": "Trader-led",
        "label": "Promotions"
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
    <div className="sap-card-head">
      <span className="sap-tile sap-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SapCommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sap-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Enterprise commerce, trading-led</Pill>
              <h1>An SAP Commerce Agency for Accounts, Catalogs and the ERP</h1>
              <p className="lead">SAP Commerce Cloud — Hybris grown up — belongs where contract pricing, account hierarchies, deep catalogs and S/4HANA already run the business. We manage the trading and the technology together: Backoffice for merchandisers, approvals buyers can finish, extensions with owners and upgrades that actually happen.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sap-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit the SAP estate
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sap-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/walmart-hero.webp"
                  alt="Retail store aisle with fully stocked shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sap-hero-stats">
                {heroStats.map((s) => (
                  <div className="sap-hero-stat" key={s.label}>
                    <span className="sap-hero-stat-icon">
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
      <section className="section sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where SAP estates quietly leak</h2>
            <p className="lead">Wrong account prices, extension archaeology and merchandisers queueing behind releases. The platform is rarely the problem; governance is.</p>
          </div>
          <div className="sap-prob-grid">
            {problems.map((p) => (
              <article className="sap-prob-card" key={p.title}>
                <span className="sap-tile sap-tile-orange sap-tile-lg">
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
      <section className="section section-soft sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Trading, storefront and estate</h2>
            <p className="lead">Eight services across catalogs, accounts and integrations — because on SAP they are one system.</p>
          </div>
          <div className="sap-services-grid">
            {services.map((s) => (
              <article className="sap-service-card" key={s.num}>
                <p className="sap-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sap-closing">
            Unsure whether prices, extensions or approvals are the constraint? An{" "}
            <Link href="/contact/">SAP Commerce audit</Link> covers extensions, version debt and account adoption as well as marketing. Packages sit on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Catalogs and accounts, run weekly</h2>
            <p className="lead">Price lists, promotions, content and orders across every market, documented so traders are not hostages to consultants.</p>
          </div>
          <div className="sap-ops-grid">
            {opsCards.map((c) => (
              <article className="sap-ops-card" key={c.title}>
                <Image
                  className="sap-card-img"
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
          <p className="sap-closing">
            Built on our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to Backoffice, approvals and ERP truth.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Demand from catalog depth</h2>
            <p className="lead">Deep technical catalogs can win search simpler stores cannot structure — if rendering, taxonomy and localisation were finished.</p>
          </div>
          <div className="sap-lanes-grid">
            {lanes.map((lane) => (
              <article className="sap-lane-card" key={lane.title}>
                <Image
                  className="sap-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="sap-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="sap-lane-label-item">
                      <h4 className="sap-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right sap-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down sap-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="sap-closing">
            The methods behind these lanes:{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Extensions, cloud and integrations</h2>
            <p className="lead">Extend SAP carefully and upgrade it regularly. Custom code should encode advantage, not forgotten workarounds.</p>
          </div>
          <Image
            className="sap-build-img"
            src="/images/ecommerce-growth-assessment-hero.webp"
            alt="Team reviewing an eCommerce growth plan in an office"
            width={1920}
            height={960}
          />
          <p className="sap-build-intro">Ten engineering areas, starting with the extension inventory most estates are afraid to read.</p>
          <div className="sap-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="sap-closing">
            Engineering process and QA are described on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section sap-page sap-navy">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Checkout for approvers, not guests</h2>
            <p className="lead">Budgets, cost centres and quote flows are where B2B conversion lives. We test by account role.</p>
          </div>
          <div className="sap-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sap-journey-item">
                <h4 className="sap-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right sap-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sap-conv-grid">
            {conversionCards.map((c) => (
              <article className="sap-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sap-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sap-closing sap-closing-navy">
            Approval logic can help or quietly cap accounts; we change it against evidence, per the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>The estate around Commerce Cloud</h2>
            <p className="lead">S/4HANA, PIM, OMS, search and lifecycle — the smallest stack that keeps prices, stock and orders agreeing.</p>
          </div>
          <div className="sap-stack-grid">
            {stackCards.map((c) => (
              <article className="sap-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sap-closing">We begin by inventorying extensions and integrations. Duplicate tooling and fragile batches usually fund the first improvements.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Six stages, estate first</h2>
            <p className="lead">How to start with SAP Commerce depends on catalogs and accounts, so the audit precedes any storefront opinion.</p>
          </div>
          <div className="sap-steps-grid">
            {steps.map((s) => (
              <article className="sap-step-card" key={s.num}>
                <p className="sap-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sap-closing">Traffic is seldom the only constraint when an approval rule can cap a whole account segment.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>By programme outcome</h2>
            <p className="lead">Cloud migration, B2B adoption or upgrade debt — choose the constraint costing orders now.</p>
          </div>
          <div className="sap-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`sap-compare-row${i % 2 === 1 ? " sap-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why enterprises hand us the estate</h2>
            <p className="lead">ERP-aware trading, extension scepticism and honest advice when SAP is too much platform.</p>
          </div>
          <div className="sap-why-grid">
            {whyUs.map((w, i) => (
              <article className="sap-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative SAP Commerce engagements</h2>
            <p className="lead">Distributor, retailer and manufacturer patterns, labelled as illustrative with no invented percentages.</p>
          </div>
          <div className="sap-case-grid">
            {cases.map((c) => (
              <article className="sap-case-card" key={c.name}>
                <Image
                  className="sap-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="sap-case-sub">{c.sub}</p>
                <div>
                  <p className="sap-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sap-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sap-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sap-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="sap-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sap-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sap-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sap-case-btns">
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
      <section className="section sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>SAP Commerce costs, fit and cloud questions</h2>
            <p className="lead">
              Costs, eligibility and Hybris migration, answered plainly. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section sap-page final-cta-blue sap-cta">
        <div className="container">
          <h2>What is your SAP estate costing in unplaced orders?</h2>
          <p className="lead">We will review catalogs, accounts, extensions, version, integrations and trading, then name the two constraints to fix first — including if the answer is a simpler platform.</p>
          <div className="btn-row sap-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit the SAP estate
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
