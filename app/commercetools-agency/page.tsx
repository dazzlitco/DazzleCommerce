import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "commercetools Agency | Headless MACH Commerce",
  description: "commercetools agency for composable commerce: API architecture, headless frontend, CMS, search, PSP and OMS, B2B and whole-stack costing.",
  alternates: { canonical: "https://dazzlecommerce.com/commercetools-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/commercetools-agency/",
    siteName: "Dazzle Commerce",
    title: "commercetools Agency | Headless MACH Commerce",
    description: "commercetools agency for composable commerce: API architecture, headless frontend, CMS, search, PSP and OMS, B2B and whole-stack costing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "commercetools Agency | Headless MACH Commerce",
    description: "commercetools agency for composable commerce: API architecture, headless frontend, CMS, search, PSP and OMS, B2B and whole-stack costing.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to start with commercetools?",
    "a": "With architecture, not a theme: define product types, channels, stores, pricing, tax and fulfilment, choose a frontend and CMS, select search, payments and OMS partners, then contract the engine and an implementation team. commercetools supplies commerce APIs; the shop customers see is yours to build or assemble."
  },
  {
    "q": "What does commercetools cost in general?",
    "a": "An enterprise platform subscription shaped by scope and volume, plus frontend build, CMS, search, PSP, OMS, integration, hosting and the engineers who keep composable pieces talking. Licence comparisons that ignore the stack are fiction."
  },
  {
    "q": "Who actually needs MACH commerce?",
    "a": "Businesses with unusual models — many brands, countries, B2B contracts, subscriptions, configurators or channels a monolith bends badly. A standard catalogue and checkout usually belong on Shopify Plus or VTEX."
  },
  {
    "q": "Does commercetools include a storefront?",
    "a": "No traditional theme store. commercetools Frontend can accelerate a composable build, and many teams use Next.js or similar with a headless CMS. Either way, design, performance and accessibility are project work."
  },
  {
    "q": "commercetools or VTEX?",
    "a": "VTEX gives operating breadth in one SaaS estate, OMS and marketplace included. commercetools gives API freedom and lets you choose every surrounding system — and pay to integrate and govern them."
  },
  {
    "q": "How long does implementation take?",
    "a": "Months, shaped by ERP, tax, OMS, data migration and how many storefronts share the engine. A thin first slice with real orders beats a two-year big bang."
  },
  {
    "q": "Can you take over an existing composable stack?",
    "a": "Yes, after mapping APIs, extensions, Connect apps, frontend, CMS, search, PSP and undocumented custom objects. We stabilise observability and releases before growth promises."
  },
  {
    "q": "Who owns the data and code?",
    "a": "You should: product, customer and order data, frontend repository, cloud accounts and vendor contracts in your name. Composable freedom is pointless if an agency holds the keys."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-cubes",
    "value": "API",
    "label": "First, composable"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "4",
    "label": "Stores, one engine"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+28%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "1.9s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Engine, frontend, CMS, search, PSP and OMS costed as one stack, never licence alone",
  "Product types, channels and pricing modelled before a designer opens a file",
  "An honest MACH test: unusual model, or Shopify Plus with less machinery?"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Enterprise cost, unclear return",
    "body": "A significant licence plus a storefront build, with no clear line from composable architecture to revenue."
  },
  {
    "icon": "fa-solid fa-diagram-project",
    "title": "Composable sprawl",
    "body": "Search, CMS, checkout, PIM and personalization each from a different vendor, integrated late and owned by nobody."
  },
  {
    "icon": "fa-solid fa-code",
    "title": "Frontend as a second platform",
    "body": "A custom storefront that needs its own roadmap, releases and performance budget, treated as a one-off project."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Integrations as an afterthought",
    "body": "ERP, OMS, payments and fulfilment connected after the storefront, so catalog, price and stock never quite agree."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO built last",
    "body": "Rendering, URL structure and hreflang decided by frontend convenience, capping organic growth for quarters."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Stores that drift apart",
    "body": "Multiple countries and languages sharing an engine but not content, pricing logic or merchandising standards."
  },
  {
    "icon": "fa-solid fa-building",
    "title": "B2B bolted on",
    "body": "Wholesale pricing, quotes and approvals forced into a B2C frontend that fights them at every step."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow despite headless",
    "body": "A heavy frontend and unoptimised media turning an API-first platform into a slow shop window."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "A custom checkout with payment and delivery choices that ignore how each market actually buys."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation per store or segment, so every order costs full price."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "An implementation partner, a frontend team and a marketing agency each owning a slice and nobody owning the outcome."
  },
  {
    "icon": "fa-solid fa-file-contract",
    "title": "Contract before scope",
    "body": "A multi-year platform commitment signed before the total cost — build, stack, team — was ever modelled."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "commercetools Architecture",
    "href": "/ecommerce-management/",
    "body": "Product types, stores, channels, carts, pricing and tax designed for the model you actually run."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Headless Storefront",
    "href": "/ecommerce-marketing/",
    "body": "commercetools Frontend or a modern web stack, with performance and accessibility budgets."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Composable Stack Selection",
    "href": "/ecommerce-seo/",
    "body": "CMS, search, PSP, OMS, tax and CRM chosen by fit and total cost, not partner incentives."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Integration and Connect",
    "href": "/ecommerce-ppc/",
    "body": "ERP, WMS, PIM and finance flows with retries, observability and named owners."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "B2B and Complex Pricing",
    "href": "/conversion-rate-optimization/",
    "body": "Accounts, contracts, quotes, approvals and channel pricing through the API model."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Multi-Region Commerce",
    "href": "/email-retention-marketing/",
    "body": "Languages, currencies, tax and fulfilment separated without cloning the engine."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Search, SEO and CRO",
    "href": "/ecommerce-development/",
    "body": "Rendered pages search engines can read, Algolia-style discovery and experiments across storefronts."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Managed Composable Operations",
    "href": "/ecommerce-creative-content/",
    "body": "Releases, API changes, vendor renewals and incident routes after launch."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Commerce Model",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "API product model and channel diagram",
    "items": [
      "Product types and attributes governed",
      "Channels, stores and price scopes",
      "Custom objects documented",
      "Promotions tested before campaigns"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Frontend and CMS",
    "img": "/images/bty-merchandising.webp",
    "alt": "Headless storefront performance report",
    "items": [
      "Traders publish without deploys",
      "Core Web Vitals budgets",
      "Accessibility checked per release"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders and Systems",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Integration monitoring across ERP and OMS",
    "items": [
      "Cart to OMS handoff observed",
      "Payment and tax exceptions queued",
      "Returns state visible everywhere"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Stack Economics",
    "img": "/images/ret-report.webp",
    "alt": "Vendor and cloud cost dashboard",
    "items": [
      "Licence plus stack cost per order",
      "Vendor renewal calendar",
      "Incident and release history"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Search",
      "CRM",
      "Channels"
    ],
    "title": "One Engine, Many Front Doors",
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Brands and countries sharing a commerce engine",
    "body": "Web, app, B2B portal and marketplaces can draw on one model. We plan demand per front door so shared data does not mean identical trading."
  },
  {
    "labels": [
      "Frontend",
      "CMS",
      "Experimentation"
    ],
    "title": "Speed You Control",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Fast headless product page on a phone",
    "body": "Headless performance is earned through rendering, caching and restraint — then experiments prove whether freedom paid."
  },
  {
    "labels": [
      "Accounts",
      "Service",
      "Data"
    ],
    "title": "Retention Without a Monolith",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Customer account and order history interface",
    "body": "Accounts, subscriptions, reordering and service data connected deliberately, because no monolith does it by accident."
  }
];

const buildItemsA = [
  "Product types, channels, stores and pricing modelled on paper first",
  "Frontend and CMS chosen with trader workflow tested",
  "Search, PSP, tax and OMS contracts costed together",
  "ERP and PIM data ownership agreed field by field",
  "API extensions and Connect apps justified, not accumulated"
];

const buildItemsB = [
  "Rendering and caching designed for SEO and speed",
  "Observability across cart, payment and order handoffs",
  "Release trains for frontend and integrations",
  "Accessibility and localisation in the definition of done",
  "Exit and data-export routes documented per vendor"
];

const journeyLabels = ["Any front door", "API cart", "Payment", "OMS handoff", "Service", "Reorder"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Server-rendered pages search can index",
      "Faceted search that respects the model",
      "Content and commerce in one journey"
    ]
  },
  {
    "title": "Product Page",
    "items": [
      "Channel price and stock truth",
      "Configurator or contract logic clear",
      "Performance budget defended"
    ]
  },
  {
    "title": "Checkout",
    "items": [
      "PSP choice by country",
      "Tax and address rules localised",
      "Failure states designed, not discovered"
    ]
  },
  {
    "title": "After Order",
    "items": [
      "OMS status back to the account",
      "Returns without support archaeology",
      "B2B reordering and approvals"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Engine",
    "items": [
      "commercetools APIs and Connect",
      "Product, cart and order model",
      "Stores and channels"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Experience",
    "items": [
      "Frontend and headless CMS",
      "Search and merchandising",
      "Experimentation"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Transactions",
    "items": [
      "PSP and fraud",
      "Tax engine",
      "Checkout observability"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Operations",
    "items": [
      "OMS and WMS",
      "ERP and finance",
      "PIM and data quality"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Governance",
    "items": [
      "Vendor costs and renewals",
      "API change management",
      "Security and access"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "MACH Fit Test",
    "body": "Unusual model proven, or a simpler platform recommended."
  },
  {
    "num": "02",
    "title": "Model the Commerce",
    "body": "Types, channels, pricing, tax and fulfilment on paper."
  },
  {
    "num": "03",
    "title": "Choose the Stack",
    "body": "Frontend, CMS, search, PSP and OMS costed together."
  },
  {
    "num": "04",
    "title": "First Real Slice",
    "body": "One storefront, real payments and orders into the OMS."
  },
  {
    "num": "05",
    "title": "Operate and Observe",
    "body": "Releases, incidents and trader workflow stabilised."
  },
  {
    "num": "06",
    "title": "Add Front Doors",
    "body": "Countries, B2B or apps on the proven engine."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Escape a monolith",
    "fit": "A slice-by-slice route, not a big bang."
  },
  {
    "goal": "Run many brands",
    "fit": "Shared engine, separate storefronts and pricing."
  },
  {
    "goal": "Complex B2B pricing",
    "fit": "Contracts and approvals modelled in the API."
  },
  {
    "goal": "Fix headless SEO",
    "fit": "Rendering, sitemaps and internal linking repaired."
  },
  {
    "goal": "Reduce stack cost",
    "fit": "Vendors audited against orders they influence."
  },
  {
    "goal": "Add a country",
    "fit": "Tax, PSP and fulfilment without cloning everything."
  },
  {
    "goal": "Take over a stack",
    "fit": "Extensions, custom objects and owners mapped."
  },
  {
    "goal": "Decide MACH or SaaS",
    "fit": "commercetools, VTEX and Shopify Plus costed whole."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Model Before Mockup",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Whole-Stack Costing",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Vendor Neutral",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Observability",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Trader Workflow",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Performance Budgets",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Data Ownership",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Overkill Honesty",
    "items": []
  }
];

const whyUsBodies = [
  "Product types and channels before homepage design.",
  "Licence, frontend, CMS, search and engineers together.",
  "Stack chosen by fit, not partner commission.",
  "Cart to OMS handoffs watched, not assumed.",
  "Merchandisers publish without developer tickets.",
  "Headless speed defended release by release.",
  "Repositories, cloud and contracts in your name.",
  "Shopify Plus or VTEX recommended when simpler wins."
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
    "name": "Illustrative: Four-Country Home Group",
    "sub": "commercetools — one engine, local fronts",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with sofa and tall windows",
    "challenge": "Four monoliths, four product models and no shared stock truth.",
    "services": "Architecture, frontend and PIM integration.",
    "strategy": "One commerce model with local pricing, tax and CMS.",
    "execution": "First country slice proven with real OMS orders.",
    "result": "Illustrative outcome: new storefronts without copying the whole estate.",
    "metrics": [
      {
        "value": "One",
        "label": "Engine"
      },
      {
        "value": "Local",
        "label": "Tax and CMS"
      },
      {
        "value": "Shared",
        "label": "Stock truth"
      }
    ]
  },
  {
    "name": "Illustrative: Contract-Pricing Distributor",
    "sub": "commercetools — B2B complexity",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Boxes and packaging on warehouse pallets",
    "challenge": "Customer contracts lived in ERP spreadsheets checkout could not read.",
    "services": "API pricing, approvals and ERP flows.",
    "strategy": "Channels and price scopes modelled around contracts.",
    "execution": "Quote, approval and reorder journeys with observability.",
    "result": "Illustrative outcome: complex pricing online without manual repricing.",
    "metrics": [
      {
        "value": "Contracts",
        "label": "Modelled"
      },
      {
        "value": "API",
        "label": "Observed"
      },
      {
        "value": "Reorder",
        "label": "Self-serve"
      }
    ]
  },
  {
    "name": "Illustrative: Beauty Stack Clean-Up",
    "sub": "commercetools — vendors reduced",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare bottles and cream jar on marble",
    "challenge": "Overlapping search, personalisation and CMS tools slowed every release.",
    "services": "Stack audit, performance and retention.",
    "strategy": "Consolidate vendors before adding features.",
    "execution": "Performance budgets and trader workflow restored.",
    "result": "Illustrative outcome: fewer contracts and a frontend team could ship again.",
    "metrics": [
      {
        "value": "Vendors",
        "label": "Fewer"
      },
      {
        "value": "Speed",
        "label": "Budgeted"
      },
      {
        "value": "Releases",
        "label": "Calmer"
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
    <div className="cmt-card-head">
      <span className="cmt-tile cmt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function CommercetoolsAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cmt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-cubes">commercetools Agency</Pill>
              <h1>A commercetools Agency for Composable Commerce That Earns Its Freedom</h1>
              <p className="lead">commercetools agency work begins with a warning: this is an API-first commerce engine, not a shop in a box. Brands with many storefronts, B2B contracts or unusual pricing gain real freedom from MACH architecture; everyone else gains vendors. We model the engine, assemble frontend, CMS, search, payments and OMS, and cost the whole stack before contracts are signed.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cmt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a commercetools audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cmt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="Warehouse aisle with tall racking, stacked boxes and a forklift"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cmt-hero-stats">
                {heroStats.map((s) => (
                  <div className="cmt-hero-stat" key={s.label}>
                    <span className="cmt-hero-stat-icon">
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
      <section className="section cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Freedom, invoiced monthly</h2>
            <p className="lead">Every composable piece is a contract, an integration and an incident route. The failures we inherit are governance failures wearing architecture clothes.</p>
          </div>
          <div className="cmt-prob-grid">
            {problems.map((p) => (
              <article className="cmt-prob-card" key={p.title}>
                <span className="cmt-tile cmt-tile-orange cmt-tile-lg">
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
      <section className="section section-soft cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>commercetools services</h2>
            <p className="lead">Architecture, headless storefront, stack selection and managed operations for complex models.</p>
          </div>
          <div className="cmt-services-grid">
            {services.map((s) => (
              <article className="cmt-service-card" key={s.num}>
                <p className="cmt-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="cmt-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">commercetools audit</Link> covers all eight plus the stack map and integration inventory.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Running an engine and its satellites</h2>
            <p className="lead">Product model, frontend releases, integration exceptions and vendor costs in one operating rhythm.</p>
          </div>
          <div className="cmt-ops-grid">
            {opsCards.map((c) => (
              <article className="cmt-ops-card" key={c.title}>
                <Image
                  className="cmt-card-img"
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
          <p className="cmt-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way a commercetools engine plus a separate frontend actually behaves.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Many front doors, one commerce model</h2>
            <p className="lead">Web, app, B2B and countries sharing data without sharing every trading decision.</p>
          </div>
          <div className="cmt-lanes-grid">
            {lanes.map((lane) => (
              <article className="cmt-lane-card" key={lane.title}>
                <Image
                  className="cmt-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="cmt-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="cmt-lane-label-item">
                      <h4 className="cmt-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right cmt-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down cmt-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="cmt-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Architecture before design</h2>
            <p className="lead">Types, channels, pricing and tax decide what the frontend can honestly promise.</p>
          </div>
          <Image
            className="cmt-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="cmt-build-intro">Ten build areas, starting with the stack map and data ownership.</p>
          <div className="cmt-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="cmt-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section cmt-page cmt-navy">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion on a frontend you own</h2>
            <p className="lead">Rendering, search, checkout failure states and performance budgets are your responsibility now. We treat them that way.</p>
          </div>
          <div className="cmt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cmt-journey-item">
                <h4 className="cmt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right cmt-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cmt-conv-grid">
            {conversionCards.map((c) => (
              <article className="cmt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cmt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cmt-closing cmt-closing-navy">
            A custom frontend and checkout are configurable enough to help or to hurt, especially across B2C and B2B. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>The composable stack, kept honest</h2>
            <p className="lead">CMS, search, PSP, OMS and tax chosen by fit and renewed only when they earn it.</p>
          </div>
          <div className="cmt-stack-grid">
            {stackCards.map((c) => (
              <article className="cmt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cmt-closing">We begin by mapping extensions, custom objects and undocumented flows in inherited stacks.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From MACH test to second storefront</h2>
            <p className="lead">Six stages, with a real order slice before estate-wide ambition.</p>
          </div>
          <div className="cmt-steps-grid">
            {steps.map((s) => (
              <article className="cmt-step-card" key={s.num}>
                <p className="cmt-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="cmt-closing">If the model is standard, the audit may recommend VTEX or Shopify Plus. That is the audit working.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Choose the complexity worth paying for</h2>
            <p className="lead">Monolith escape, B2B pricing, or stack cost — one decision at a time.</p>
          </div>
          <div className="cmt-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`cmt-compare-row${i % 2 === 1 ? " cmt-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why complex retailers work with us</h2>
            <p className="lead">Model-first architecture, vendor neutrality and whole-stack maths.</p>
          </div>
          <div className="cmt-why-grid">
            {whyUs.map((w, i) => (
              <article className="cmt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative commercetools patterns</h2>
            <p className="lead">Three illustrative composable estates — directional examples, not promised statistics.</p>
          </div>
          <div className="cmt-case-grid">
            {cases.map((c) => (
              <article className="cmt-case-card" key={c.name}>
                <Image
                  className="cmt-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="cmt-case-sub">{c.sub}</p>
                <div>
                  <p className="cmt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cmt-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cmt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cmt-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="cmt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cmt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cmt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cmt-case-btns">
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
      <section className="section cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>commercetools FAQs</h2>
            <p className="lead">
              Eight questions that come up in most commercetools conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section cmt-page final-cta-blue cmt-cta">
        <div className="container">
          <h2>What does your composable stack really cost per order?</h2>
          <p className="lead">Share the vendor and integration map. We will review engine, frontend, CMS, search, PSP and OMS, then name the first two repairs.</p>
          <div className="btn-row cmt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a commercetools audit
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
