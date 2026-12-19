import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Elastic Path Agency | Composable Commerce Experts",
  description: "Elastic Path agency for composable commerce: APIs, Product Experience Manager, multi-brand catalogs, subscriptions, integrations and costs.",
  alternates: { canonical: "https://dazzlecommerce.com/elastic-path-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/elastic-path-agency/",
    siteName: "Dazzle Commerce",
    title: "Elastic Path Agency | Composable Commerce Experts",
    description: "Elastic Path agency for composable commerce: APIs, Product Experience Manager, multi-brand catalogs, subscriptions, integrations and costs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elastic Path Agency | Composable Commerce Experts",
    description: "Elastic Path agency for composable commerce: APIs, Product Experience Manager, multi-brand catalogs, subscriptions, integrations and costs.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to start with Elastic Path?",
    "a": "Start by deciding what you will compose and what you refuse to build. Elastic Path supplies commerce APIs, catalog and product experience tooling; you choose storefront, CMS, search, payments and the team to integrate them. We map that architecture against trading needs before licences, because freedom without owners becomes a pile of vendors."
  },
  {
    "q": "Who is Elastic Path for?",
    "a": "Brands and B2B sellers whose model does not fit a template — multi-brand catalogs, complex products, subscriptions or services beside goods, many touchpoints — and who have, or hire, engineering capacity. A simple store wanting themes and apps should buy Shopify and sleep better."
  },
  {
    "q": "What does Elastic Path cost?",
    "a": "Platform subscription on commercial terms, plus storefront and integration build, the composed services around it, and ongoing engineering. Total cost is architecture plus team, so we price the whole stack and compare it with suite and SaaS routes before commitment."
  },
  {
    "q": "Composable or SAP Commerce?",
    "a": "SAP brings an enterprise suite and ERP gravity; Elastic Path brings APIs and choice. Choose SAP when account complexity and the SAP estate dominate, composable when unique models and touchpoints do — and your team can own integrations."
  },
  {
    "q": "Elastic Path, commercetools or BigCommerce?",
    "a": "commercetools is the other API-first heavyweight, BigCommerce the SaaS with headless options, Elastic Path often considered where product experience and complex catalogs matter. We compare model fit, team and total stack, not keynote vocabulary."
  },
  {
    "q": "What is Product Experience Manager for?",
    "a": "Shaping catalogs, hierarchies and product data for different brands, channels and audiences without cloning the business. It pays when one product must appear differently to dealers, consumers and regions."
  },
  {
    "q": "Who maintains all the integrations?",
    "a": "Someone named, with monitoring and contracts. Composer and APIs reduce plumbing; they do not abolish ownership. Our engagements include integration registers, alerts and upgrade duties."
  },
  {
    "q": "Can we migrate in phases?",
    "a": "Yes — composable's real advantage. A brand, region or touchpoint can move while the legacy core still trades, provided product, price and customer truth are agreed first."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "API-first",
    "label": "Commerce as services"
  },
  {
    "icon": "fa-solid fa-book-open",
    "value": "PXM",
    "label": "Catalogs by audience"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "Composer",
    "label": "Integrations with owners"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "Phased",
    "label": "Brand by brand"
  }
];

const heroChecks = [
  "Architecture chosen from the business model — brands, dealers, subscriptions and touchpoints — not from composable fashion",
  "Every composed service with an owner, contract and alert, so freedom does not decay into vendor archaeology",
  "Storefronts free to differ while product, price and customer truth stay singular"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Composable as fashion",
    "body": "APIs bought for a store a template would have served."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "No engineering owner",
    "body": "Integrations built by a project team that left."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Vendor pile, no register",
    "body": "Search, CMS, payments and tax each blaming another."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Catalog cloned per brand",
    "body": "One product maintained five times, differently."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Storefront freedom, data chaos",
    "body": "Beautiful touchpoints disagreeing on price."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "SEO forgotten in headless",
    "body": "Rendering and canonicals left to the frontend backlog."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Checkout reinvented badly",
    "body": "Custom flows weaker than the SaaS you escaped."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Subscriptions bolted on",
    "body": "Recurring billing and entitlements as afterthoughts."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "B2B roles improvised",
    "body": "Dealer pricing and approvals hacked into consumer flows."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Performance by hope",
    "body": "API calls stacked until pages crawl."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Legacy migration big-bang",
    "body": "Everything moved at once, nothing reversible."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Total cost never totalled",
    "body": "Licence quoted, stack and team ignored."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Composable Trading Management",
    "href": "/ecommerce-management/",
    "body": "Catalogs, promotions and touchpoints run as one operation."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Multi-Brand Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Demand planned per brand and audience without cloning data."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Headless SEO",
    "href": "/ecommerce-seo/",
    "body": "Rendering, structured data and canonicals across storefronts."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Feeds From Product Truth",
    "href": "/ecommerce-ppc/",
    "body": "Paid media fed by governed catalog data."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Touchpoint CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Web, dealer portal and app flows tested separately."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Subscription and Lifecycle Retention",
    "href": "/email-retention-marketing/",
    "body": "Replenishment, entitlements and repeat revenue."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "APIs, Composer and Integrations",
    "href": "/ecommerce-development/",
    "body": "Storefronts, ERP, PIM, OMS, search and payments connected."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Product Experience Content",
    "href": "/ecommerce-creative-content/",
    "body": "Catalog content shaped per audience in PXM."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Product experience",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "items": [
      "Hierarchies and catalogs by brand and audience",
      "Attributes governed once, presented many ways",
      "Bundles, services and subscriptions modelled",
      "Media and documents per touchpoint"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Pricing and accounts",
    "img": "/images/b2b-acquisition.webp",
    "alt": "A procurement team meeting around a desk",
    "items": [
      "Dealer, consumer and regional price books",
      "Promotions without storefront hacks",
      "Roles and approvals where B2B needs them"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders across services",
    "img": "/images/ecommerce-growth-assessment-checkout.webp",
    "alt": "Laptop showing an online checkout order summary page",
    "items": [
      "OMS, ERP and payment status reconciled",
      "Fulfilment promises per channel",
      "Returns and subscription changes owned"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Stack reporting",
    "img": "/images/ecommerce-growth-assessment-statistics.webp",
    "alt": "Printed performance charts and a laptop used to review eCommerce market data",
    "items": [
      "Revenue by brand, touchpoint and audience",
      "API and integration health beside trading",
      "Vendor cost against orders"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "Headless SEO",
      "Product feeds",
      "Brand campaigns",
      "Content"
    ],
    "title": "Demand per touchpoint",
    "img": "/images/ecommerce-seo-hero.webp",
    "alt": "Search analytics charts on a laptop screen",
    "body": "Each storefront earns its own search and campaigns while product truth stays central."
  },
  {
    "labels": [
      "Dealer UX",
      "Subscriptions",
      "Checkout"
    ],
    "title": "Models templates refuse",
    "img": "/images/ecommerce-ppc-hero.webp",
    "alt": "Advertising performance dashboard on a laptop",
    "body": "Configured products, dealer pricing and recurring orders finished without workarounds."
  },
  {
    "labels": [
      "Entitlements",
      "Replenishment",
      "Lifecycle"
    ],
    "title": "Repeat by design",
    "img": "/images/email-retention-marketing-hero.webp",
    "alt": "Phone showing unread email notifications",
    "body": "Subscriptions, service renewals and reorder built into the model, not bolted on."
  }
];

const buildItemsA = [
  "Composable architecture and vendor selection",
  "Headless storefronts with rendering and SEO budgets",
  "PXM catalog and hierarchy modelling",
  "Phased migration by brand, region or touchpoint",
  "Dealer portals and B2B roles"
];

const buildItemsB = [
  "Subscriptions, bundles and services beside goods",
  "Composer and API integrations with monitoring",
  "ERP, PIM, OMS, search, CMS and payments",
  "API performance and caching discipline",
  "Integration register, alerts and upgrade duties"
];

const journeyLabels = ["Touchpoint", "Catalog view", "Configured product", "Price book", "Checkout", "Entitlement"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Search tuned per audience",
      "Catalog views that match the buyer",
      "Content and commerce together"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Configuration without dead ends",
      "Dealer or consumer price clear",
      "Documents and compatibility"
    ]
  },
  {
    "title": "Cart",
    "items": [
      "Goods, services and subscriptions together",
      "Promotions that explain themselves",
      "Tax and delivery by region"
    ]
  },
  {
    "title": "Checkout and after",
    "items": [
      "Payments per market",
      "Entitlements activated cleanly",
      "Testing per touchpoint"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Demand services",
    "items": [
      "CMS and content",
      "Search and personalisation",
      "Lifecycle and loyalty"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Data",
    "items": [
      "Analytics and consent",
      "Product and customer truth",
      "Integration monitoring"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "OMS and warehouse",
      "Payments, tax and fraud",
      "Returns and subscriptions"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Experience",
    "items": [
      "Storefront frameworks",
      "Apps and dealer portals",
      "Support and documents"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Core systems",
    "items": [
      "ERP and PIM",
      "CRM and finance",
      "Composer connections"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Model audit",
    "body": "Brands, audiences, products, touchpoints and the current stack's real cost."
  },
  {
    "num": "02",
    "title": "Compose or don't",
    "body": "Suite, SaaS and API-first compared honestly before licences."
  },
  {
    "num": "03",
    "title": "Architecture plan",
    "body": "Services, owners, contracts and a phased first slice."
  },
  {
    "num": "04",
    "title": "Build the slice",
    "body": "One brand or touchpoint trading, integrations monitored."
  },
  {
    "num": "05",
    "title": "Measure the stack",
    "body": "Orders, API health and vendor cost together."
  },
  {
    "num": "06",
    "title": "Extend by touchpoint",
    "body": "New brands and regions on governed truth."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Escape a template",
    "fit": "Unique models modelled properly in APIs."
  },
  {
    "goal": "Run many brands",
    "fit": "One product truth, many catalog views."
  },
  {
    "goal": "Sell to dealers",
    "fit": "Portals, price books and approvals."
  },
  {
    "goal": "Add subscriptions",
    "fit": "Billing and entitlements by design."
  },
  {
    "goal": "Fix headless SEO",
    "fit": "Rendering and canonicals across storefronts."
  },
  {
    "goal": "Tame the vendor pile",
    "fit": "Register, owners, alerts and contracts."
  },
  {
    "goal": "Migrate in phases",
    "fit": "Brand by brand, legacy still trading."
  },
  {
    "goal": "Know total cost",
    "fit": "Licence, stack and team in one number."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Model before APIs",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Vendor sceptics",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Product-truth governors",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Phased migrators",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Integration owners",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Honest SaaS advice",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "One architecture lead",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Stack-cost reporting",
    "items": []
  }
];

const whyUsBodies = [
  "Brands, dealers and subscriptions decide the architecture.",
  "Every service must earn its contract and alert.",
  "Catalogs governed once in PXM, presented many ways.",
  "No big-bang migrations where a slice will do.",
  "Composer connections monitored like trading.",
  "If Shopify fits, we will say so plainly.",
  "Storefront, APIs and marketing under one lead.",
  "Orders beside vendor and engineering cost."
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
    "name": "Illustrative: Multi-brand manufacturer",
    "sub": "Elastic Path — catalogs by audience",
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "challenge": "One product maintained differently for dealers, consumers and regions.",
    "services": "PXM modelling and storefronts.",
    "strategy": "Govern product truth once, shape catalog views per audience.",
    "execution": "Hierarchy rebuild, price books, dealer portal.",
    "result": "Illustrative aim: brands differing without data chaos.",
    "metrics": [
      {
        "value": "Singular",
        "label": "Product truth"
      },
      {
        "value": "Many",
        "label": "Catalog views"
      },
      {
        "value": "Clear",
        "label": "Dealer prices"
      }
    ]
  },
  {
    "name": "Illustrative: Equipment plus services",
    "sub": "Elastic Path — subscriptions",
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "challenge": "Machines sold online, service plans and parts handled by phone.",
    "services": "Composable build and lifecycle.",
    "strategy": "Goods, subscriptions and entitlements in one model.",
    "execution": "Recurring billing, reorder and service touchpoints.",
    "result": "Illustrative aim: repeat revenue by design.",
    "metrics": [
      {
        "value": "Together",
        "label": "Goods and services"
      },
      {
        "value": "Active",
        "label": "Entitlements"
      },
      {
        "value": "Easier",
        "label": "Reorder"
      }
    ]
  },
  {
    "name": "Illustrative: Legacy retailer",
    "sub": "Elastic Path — phased migration",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "challenge": "A monolith everyone feared, and a new brand that could not wait.",
    "services": "Architecture and phased delivery.",
    "strategy": "Move the new brand first, agree truth, leave legacy trading.",
    "execution": "API slice, integrations monitored, SEO protected.",
    "result": "Illustrative aim: progress without a big bang.",
    "metrics": [
      {
        "value": "Phased",
        "label": "By brand"
      },
      {
        "value": "Protected",
        "label": "Search"
      },
      {
        "value": "Owned",
        "label": "Integrations"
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
    <div className="elp-card-head">
      <span className="elp-tile elp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ElasticPathAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero elp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Composable, with owners</Pill>
              <h1>An Elastic Path Agency for Models Templates Refuse</h1>
              <p className="lead">Elastic Path is commerce as APIs: catalog and product experience at the centre, storefront, search, CMS and payments composed around it. It suits multi-brand, dealer, subscription and touchpoint complexity — provided someone owns the integrations. We architect, build and trade that stack, and we will recommend SaaS when freedom is not what you need.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row elp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Test the composable case
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="elp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/adobe-commerce-hero.webp"
                  alt="Interior of a large modern department store with merchandise displays"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="elp-hero-stats">
                {heroStats.map((s) => (
                  <div className="elp-hero-stat" key={s.label}>
                    <span className="elp-hero-stat-icon">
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
      <section className="section elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>How composable estates go wrong</h2>
            <p className="lead">APIs bought as fashion, vendors without owners and catalogs cloned per brand. Freedom needs governance or it becomes archaeology.</p>
          </div>
          <div className="elp-prob-grid">
            {problems.map((p) => (
              <article className="elp-prob-card" key={p.title}>
                <span className="elp-tile elp-tile-orange elp-tile-lg">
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
      <section className="section section-soft elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Architecture, catalogs and touchpoints</h2>
            <p className="lead">Eight services from PXM modelling to stack-cost reporting, for teams composing deliberately.</p>
          </div>
          <div className="elp-services-grid">
            {services.map((s) => (
              <article className="elp-service-card" key={s.num}>
                <p className="elp-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="elp-closing">
            Unsure the model justifies APIs? An{" "}
            <Link href="/contact/">Elastic Path audit</Link> covers model fit, vendor pile and total stack cost. Packages sit on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Many storefronts, one truth</h2>
            <p className="lead">Catalogs, price books and promotions governed centrally while brands and portals differ in public.</p>
          </div>
          <div className="elp-ops-grid">
            {opsCards.map((c) => (
              <article className="elp-ops-card" key={c.title}>
                <Image
                  className="elp-card-img"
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
          <p className="elp-closing">
            Governed like our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to APIs, audiences and integration health.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Demand per brand and touchpoint</h2>
            <p className="lead">Headless storefronts must earn search individually; product truth and feeds stay singular underneath.</p>
          </div>
          <div className="elp-lanes-grid">
            {lanes.map((lane) => (
              <article className="elp-lane-card" key={lane.title}>
                <Image
                  className="elp-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="elp-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="elp-lane-label-item">
                      <h4 className="elp-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right elp-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down elp-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="elp-closing">
            Methods behind the lanes:{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>APIs, PXM and Composer</h2>
            <p className="lead">Build the slice that trades, monitor every connection and extend by brand or region — no big-bang heroics.</p>
          </div>
          <Image
            className="elp-build-img"
            src="/images/our-technology-stack-data-viz.webp"
            alt="Screen showing eCommerce performance data visualisation"
            width={1920}
            height={960}
          />
          <p className="elp-build-intro">Ten engineering areas, beginning with what you should refuse to build.</p>
          <div className="elp-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="elp-closing">
            Engineering and QA approach: our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section elp-page elp-navy">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Configured, dealer and recurring checkout</h2>
            <p className="lead">The flows templates refuse are the point. We test goods, services and subscriptions together.</p>
          </div>
          <div className="elp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="elp-journey-item">
                <h4 className="elp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right elp-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="elp-conv-grid">
            {conversionCards.map((c) => (
              <article className="elp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list elp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="elp-closing elp-closing-navy">
            Custom checkout is a liability until tested by audience; method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>The composed stack, registered</h2>
            <p className="lead">CMS, search, payments, OMS and ERP — each with an owner, contract and alert.</p>
          </div>
          <div className="elp-stack-grid">
            {stackCards.map((c) => (
              <article className="elp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="elp-closing">Most stacks contain a service nobody owns and a contract nobody has read. The register comes first.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Six stages, model first</h2>
            <p className="lead">How to start with Elastic Path is an architecture decision, so suite and SaaS are compared before licences.</p>
          </div>
          <div className="elp-steps-grid">
            {steps.map((s) => (
              <article className="elp-step-card" key={s.num}>
                <p className="elp-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="elp-closing">A beautiful storefront on disagreeing product data is just faster confusion.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>By model, not fashion</h2>
            <p className="lead">Multi-brand, dealers, subscriptions or phased migration — pick the complexity you actually have.</p>
          </div>
          <div className="elp-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`elp-compare-row${i % 2 === 1 ? " elp-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why teams trust us with the stack</h2>
            <p className="lead">Model-first architecture, vendor scepticism and honest SaaS advice when APIs are overkill.</p>
          </div>
          <div className="elp-why-grid">
            {whyUs.map((w, i) => (
              <article className="elp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Elastic Path engagements</h2>
            <p className="lead">Multi-brand, services and phased migration patterns, labelled without invented metrics.</p>
          </div>
          <div className="elp-case-grid">
            {cases.map((c) => (
              <article className="elp-case-card" key={c.name}>
                <Image
                  className="elp-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="elp-case-sub">{c.sub}</p>
                <div>
                  <p className="elp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="elp-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="elp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="elp-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="elp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="elp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="elp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row elp-case-btns">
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
      <section className="section elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Elastic Path costs, fit and composable questions</h2>
            <p className="lead">
              Costs, eligibility and phased migration, plainly. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section elp-page final-cta-blue elp-cta">
        <div className="container">
          <h2>Do you need composable, or just a better store?</h2>
          <p className="lead">We will map brands, audiences, products and touchpoints, price the whole stack and team, and tell you whether Elastic Path, a suite or SaaS deserves the contract.</p>
          <div className="btn-row elp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Test the composable case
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
