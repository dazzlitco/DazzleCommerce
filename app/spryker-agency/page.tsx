import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Spryker Agency | Composable B2B and Marketplace Commerce",
  description: "Spryker development and growth: composable B2B, marketplace and multi-store models, Glue APIs, ERP and PIM integration, SEO and account-based trading.",
  alternates: { canonical: "https://dazzlecommerce.com/spryker-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/spryker-agency/",
    siteName: "Dazzle Commerce",
    title: "Spryker Agency | Composable B2B and Marketplace Commerce",
    description: "Spryker development and growth: composable B2B, marketplace and multi-store models, Glue APIs, ERP and PIM integration, SEO and account-based trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spryker Agency | Composable B2B and Marketplace Commerce",
    description: "Spryker development and growth: composable B2B, marketplace and multi-store models, Glue APIs, ERP and PIM integration, SEO and account-based trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to start with Spryker?",
    "a": "Start with the business model, not a theme: stores, currencies, company accounts, merchants, price lists and integrations mapped, then a Spryker licence and cloud discussion, a phased build and a pilot account group. We scope that before anyone writes code."
  },
  {
    "q": "How much does Spryker cost?",
    "a": "Custom commercial terms rather than a public price list: licence or Spryker Cloud, implementation, storefront, integrations and an internal product owner. Expect a programme budget measured in months of team time, and judge it against the complexity it removes."
  },
  {
    "q": "Who is Spryker eligible for, in practice?",
    "a": "Manufacturers, distributors, wholesalers and marketplace operators whose models broke SaaS: approvals, quotes, assortments per customer, merchant commissions, multiple business models. A standard B2C catalogue rarely justifies it."
  },
  {
    "q": "Spryker, SAP Commerce or Adobe Commerce?",
    "a": "SAP suits an SAP estate, Adobe suits content-heavy B2C with B2B added, Spryker suits teams wanting modular PHP and multi-model commerce without a suite. commercetools is API-only and leaves more to build."
  },
  {
    "q": "Can Spryker run B2B and a marketplace together?",
    "a": "Yes: company accounts buying from you and from merchants, with commissions, payouts and catalogue governance. The hard part is operating merchants well, not switching the module on."
  },
  {
    "q": "Headless or Yves storefront?",
    "a": "Yves gets you trading with Spryker's own frontend; headless through Glue APIs suits distinct experiences, apps or existing React teams. Headless without an SEO and performance budget is an expensive way to go slower."
  },
  {
    "q": "Can you take over another integrator's Spryker build?",
    "a": "Yes, starting with a module and customisation inventory, upgrade position, integration map and tracking reconciliation. You keep the audit either way."
  },
  {
    "q": "Who owns the code, data and accounts?",
    "a": "You own your data, custom code and accounts subject to your Spryker contract. We work in your repositories and cloud, documented, so another team could pick it up."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-industry",
    "value": "Composable",
    "label": "Modular PHP platform"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "B2B + MP",
    "label": "Accounts and merchants"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "Glue API",
    "label": "Headless storefronts"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "Cloud",
    "label": "Spryker Cloud or yours"
  }
];

const heroChecks = [
  "Spryker earns its licence when company accounts, contract prices, approvals, merchants and several stores share one platform — we will say so if Shopify would honestly do",
  "Modular PHP with Zed back end, Yves or headless storefronts and Glue APIs, governed so upgrades stay routine instead of archaeological",
  "ERP, PIM, OMS and tax integrations treated as the product, because a B2B storefront with wrong contract prices is a phone-order generator"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Composable bought for a simple shop",
    "body": "Licence and team costs carrying complexity the business never had."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Contract prices drifting from ERP",
    "body": "Buyers see one price online, another on the quote, and phone the rep instead."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Approvals demoed, never finished",
    "body": "Budgets, cost centres and approval chains half-built, so accounts cannot self-serve."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Merchants onboarded, nobody governing",
    "body": "Duplicate catalogue, late payouts and disputes living in spreadsheets."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Customisation in every module",
    "body": "Upgrades feared for years because nobody recorded what was changed or why."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Headless storefront, invisible to Google",
    "body": "Client-side rendering, missing canonicals and product data search engines never see."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "PIM data nobody merchandises",
    "body": "Technical attributes imported faithfully and understood by no buyer."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Quotes outside the platform",
    "body": "RFQs in email, orders in Spryker, margin visible nowhere."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Assortments leaking between customers",
    "body": "Restricted ranges and customer-specific prices exposed by sloppy store setup."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Search that cannot find a part number",
    "body": "Industrial buyers type SKUs, OEM references and dimensions, not marketing names."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Integrations without monitoring",
    "body": "ERP sync fails on Friday and Monday's orders carry Friday's stock."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Integrator and marketers blaming each other",
    "body": "Architecture owned by one party, revenue by nobody."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Spryker Operations Management",
    "href": "/ecommerce-management/",
    "body": "Stores, accounts, merchants, price lists and merchandising run on a documented rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Account-Based Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Demand by industry, account tier and assortment, not generic B2C campaigns."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Spryker SEO for Deep Catalogues",
    "href": "/ecommerce-seo/",
    "body": "Part numbers, specifications and category taxonomy rendered and indexed properly."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid Search for B2B Demand",
    "href": "/ecommerce-ppc/",
    "body": "SKU and problem-led search, Shopping where it fits, feeds from governed PIM data."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "CRO for Company Accounts",
    "href": "/conversion-rate-optimization/",
    "body": "Quick order, reorder, approvals and quote flows tested with real buyers."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Retention and Reorder",
    "href": "/email-retention-marketing/",
    "body": "Consumable cycles, contract renewals and account lapsed-buyer programmes."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Spryker Development",
    "href": "/ecommerce-development/",
    "body": "Modules, Glue APIs, storefronts and integrations built with upgrade discipline."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Technical Content and Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Specification, CAD, compliance and application content buyers actually need."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue and PIM",
    "img": "/images/aut-catalog.webp",
    "alt": "A vehicle parked beside warehouse shelves stacked with boxes",
    "items": [
      "Products, variants and merchant ranges governed",
      "Attributes and facets per industry",
      "Customer assortments and restricted ranges",
      "Documents, CAD and compliance files"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Accounts and Pricing",
    "img": "/images/b2b-demand.webp",
    "alt": "Two business buyers discussing documents over coffee",
    "items": [
      "Company accounts, roles and budgets",
      "Contract price lists synced from ERP",
      "Approvals, quotes and cost centres"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders and Merchants",
    "img": "/images/ecommerce-management-hero.webp",
    "alt": "Warehouse aisle stacked with boxes and pallets",
    "items": [
      "Order, quote and payout monitoring",
      "Merchant SLAs and dispute handling",
      "Delivery promises by warehouse and merchant"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-growth-assessment-stock-check.webp",
    "alt": "An inspector checking stock with a clipboard",
    "items": [
      "Revenue by store, account and merchant",
      "Quote-to-order and reorder rates",
      "Integration health beside trading numbers"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Part-number search",
      "Paid search",
      "Industry content"
    ],
    "title": "Qualified Demand",
    "img": "/images/b2b-conversion.webp",
    "alt": "Business people signing a supply agreement at a table",
    "body": "Engineers and buyers searching by SKU, OEM reference and specification, landing on pages that render fast and show their contract price after login."
  },
  {
    "labels": [
      "Quick order",
      "Approvals",
      "Quotes"
    ],
    "title": "Account Conversion",
    "img": "/images/ecommerce-development-northline-desktop.webp",
    "alt": "Desktop monitor showing a B2B bulk product listing with contract pricing in a warehouse office",
    "body": "Reorder pads, CSV upload, approval clarity and quote requests that stay inside Spryker instead of leaking to email."
  },
  {
    "labels": [
      "Reorder",
      "Contracts",
      "Lapsed accounts"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ret-hero.webp",
    "alt": "Store owner packing repeat customer orders beside a laptop in a small eCommerce workspace",
    "body": "Consumable cycles and contract renewals prompted by account, so reps spend time on growth rather than repeat paperwork."
  }
];

const buildItemsA = [
  "Business-model design: stores, merchants, accounts and assortments",
  "Yves or headless storefronts through Glue APIs",
  "Multi-store, multi-currency and multi-language setup",
  "Migration from SAP, Adobe Commerce or homegrown B2B portals",
  "Merchant onboarding, commissions and payouts"
];

const buildItemsB = [
  "Company accounts, budgets, approvals and RFQ flows",
  "Module customisation with an upgrade-safe record",
  "ERP, PIM, OMS, CRM, payment and tax integrations",
  "Performance budgets for catalogue-scale search",
  "Spryker Cloud or your cloud, staging, monitoring and incident response"
];

const journeyLabels = [
  "Part search",
  "Specification",
  "Contract price",
  "Approval",
  "Order",
  "Reorder"
];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "SKU, OEM and dimension search",
      "Facets engineers recognise",
      "Assortment-aware navigation"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Specifications, documents and CAD",
      "Account price and stock by warehouse",
      "Substitutes and compatible parts"
    ]
  },
  {
    "title": "Buying",
    "items": [
      "Quick order and CSV upload",
      "Budgets and approval status clear",
      "Quote request without leaving the basket"
    ]
  },
  {
    "title": "Checkout and Testing",
    "items": [
      "Cost centres and purchase orders",
      "Payment terms by account",
      "Tests rolled out per store"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Demand",
    "items": [
      "Account-based marketing tools",
      "Technical content and webinars",
      "Distributor and partner portals"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Data",
    "items": [
      "PIM and product syndication",
      "Analytics by account and merchant",
      "Integration monitoring and alerting"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Operations",
    "items": [
      "ERP and warehouse systems",
      "OMS and carrier platforms",
      "Merchant payout and tax services"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Experience",
    "items": [
      "Enterprise search and recommendations",
      "CPQ and configurators",
      "Service desk and spare-parts flows"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Business Systems",
    "items": [
      "CRM and sales pipelines",
      "Contract and rebate management",
      "Finance, credit and collections"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Model audit",
    "body": "Stores, accounts, merchants, customisations, integrations and where orders leak to phone and email."
  },
  {
    "num": "02",
    "title": "Economics",
    "body": "Licence, team and integration costs weighed against order automation and account growth."
  },
  {
    "num": "03",
    "title": "Phased plan",
    "body": "A pilot store or account group first, with ERP pricing right before breadth."
  },
  {
    "num": "04",
    "title": "Build and integrate",
    "body": "Modules, storefront and systems through staging, with buyers testing approvals."
  },
  {
    "num": "05",
    "title": "Adopt",
    "body": "Account onboarding, rep training and reorder programmes, because B2B platforms fail on adoption."
  },
  {
    "num": "06",
    "title": "Scale models",
    "body": "More stores, merchants or countries once the first model trades cleanly."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Digitise B2B ordering",
    "fit": "Accounts, contract prices, approvals and quick order that reps trust."
  },
  {
    "goal": "Launch a marketplace",
    "fit": "Merchants, commissions, payouts and catalogue governance."
  },
  {
    "goal": "Replace a homegrown portal",
    "fit": "Spryker modelling with ERP and PIM integration."
  },
  {
    "goal": "Win part-number search",
    "fit": "Technical SEO for deep, specification-led catalogues."
  },
  {
    "goal": "Fix upgrade fear",
    "fit": "Customisation inventory, consolidation and staged upgrades."
  },
  {
    "goal": "Add headless experiences",
    "fit": "Glue API storefronts or apps with SEO protected."
  },
  {
    "goal": "Run several countries",
    "fit": "Stores, currencies, tax and assortments on one platform."
  },
  {
    "goal": "Grow account revenue",
    "fit": "Reorder, lapsed-buyer and contract-renewal programmes."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Model Before Modules",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "ERP Truth",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "Upgrade Discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Adoption Focus",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Technical SEO",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Honest Platform Advice",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "One Team for Build and Trade",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Documented Handover",
    "items": []
  }
];

const whyUsBodies = [
  "We design accounts, merchants and assortments before discussing features.",
  "Contract prices and stock come from the system of record, monitored daily.",
  "Every customisation recorded with a reason, so upgrades stay boring.",
  "Reps and buyers trained; a portal nobody uses is not digital transformation.",
  "Part numbers and specifications indexed, even behind account pricing.",
  "If SaaS fits, we will recommend SaaS and lose the bigger programme.",
  "The people who fix approvals also answer for account revenue.",
  "Your repositories, your cloud, runbooks another team could follow."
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
    "sub": "Spryker scenario — B2B accounts",
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine in a workshop",
    "challenge": "A hypothetical distributor's buyers phone reps because online prices differ from contract prices.",
    "services": "ERP pricing, approvals, quick order.",
    "strategy": "Sync price lists from ERP, finish approval chains, add CSV reorder.",
    "execution": "Pilot with ten accounts, rep training, integration monitoring.",
    "result": "Illustrative outcome: online ordering becomes trustworthy; no client figures claimed.",
    "metrics": [
      {
        "value": "Synced",
        "label": "Contract prices"
      },
      {
        "value": "Finished",
        "label": "Approvals"
      },
      {
        "value": "Pilot",
        "label": "Accounts"
      }
    ]
  },
  {
    "name": "Illustrative: Building-supplies marketplace",
    "sub": "Spryker scenario — merchants",
    "img": "/images/international-ecommerce-expansion-market-europe.webp",
    "alt": "Amsterdam canal houses with parcel deliveries stacked outside a shop",
    "challenge": "An imagined marketplace onboards merchants faster than catalogue governance allows.",
    "services": "Merchant operations, payouts, SEO.",
    "strategy": "Catalogue rules, commission automation, category rebuild.",
    "execution": "Merchant scorecards and dispute workflow.",
    "result": "Illustrative outcome: growth the operations team can actually govern.",
    "metrics": [
      {
        "value": "Governed",
        "label": "Catalogue"
      },
      {
        "value": "Automated",
        "label": "Payouts"
      },
      {
        "value": "Clear",
        "label": "SLAs"
      }
    ]
  },
  {
    "name": "Illustrative: Manufacturer spare parts",
    "sub": "Spryker scenario — part search",
    "img": "/images/sft-hero.webp",
    "alt": "A group training together in a gym",
    "challenge": "A sample manufacturer hides spare parts behind marketing names engineers never type.",
    "services": "Search, PIM data, technical SEO.",
    "strategy": "Index SKUs, OEM references and dimensions; link parts to machines.",
    "execution": "Exploded diagrams and substitute rules.",
    "result": "Illustrative outcome: engineers find the part first time.",
    "metrics": [
      {
        "value": "SKU",
        "label": "Search"
      },
      {
        "value": "Linked",
        "label": "Machines"
      },
      {
        "value": "Fewer",
        "label": "Calls"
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
    <div className="spr-card-head">
      <span className="spr-tile spr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SprykerAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero spr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Spryker Agency</Pill>
              <h1>A Spryker Agency for B2B Models That Broke SaaS</h1>
              <p className="lead">Spryker is modular, composable commerce for manufacturers, distributors and marketplace operators: company accounts, contract prices, approvals, merchants and multiple stores in one PHP platform. We build it, integrate it with ERP and PIM, and then answer for whether accounts actually order.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row spr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spryker audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="spr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="A forklift moving pallets through a distribution warehouse"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="spr-hero-stats">
                {heroStats.map((s) => (
                  <div className="spr-hero-stat" key={s.label}>
                    <span className="spr-hero-stat-icon">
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
      <section className="section spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where Spryker programmes go wrong</h2>
            <p className="lead">Wrong contract prices, unfinished approvals and ungoverned merchants do more damage than any missing feature.</p>
          </div>
          <div className="spr-prob-grid">
            {problems.map((p) => (
              <article className="spr-prob-card" key={p.title}>
                <span className="spr-tile spr-tile-orange spr-tile-lg">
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
      <section className="section section-soft spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Spryker services, build and trade</h2>
            <p className="lead">Operations, account marketing, technical SEO, development and retention — one team for architecture and revenue.</p>
          </div>
          <div className="spr-services-grid">
            {services.map((s) => (
              <article className="spr-service-card" key={s.num}>
                <p className="spr-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="spr-closing">Want the leak found first? A <Link href="/contact/">Spryker audit</Link> covers model, modules and integrations; packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Stores, accounts and merchants, operated</h2>
            <p className="lead">Price lists, assortments, quotes and payouts checked with the same seriousness as uptime.</p>
          </div>
          <div className="spr-ops-grid">
            {opsCards.map((c) => (
              <article className="spr-ops-card" key={c.title}>
                <Image
                  className="spr-card-img"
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
          <p className="spr-closing">Operating rhythm from our <Link href="/ecommerce-management/">eCommerce management</Link> practice.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Demand, account conversion and reorder</h2>
            <p className="lead">Buyers search part numbers, need approval, and reorder consumables. Three lanes built for that reality.</p>
          </div>
          <div className="spr-lanes-grid">
            {lanes.map((lane) => (
              <article className="spr-lane-card" key={lane.title}>
                <Image
                  className="spr-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="spr-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="spr-lane-label-item">
                      <h4 className="spr-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right spr-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down spr-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="spr-closing">Lanes in detail: <Link href="/ecommerce-marketing/">marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Composable development with upgrade discipline</h2>
            <p className="lead">Zed, Yves, Glue APIs and modules, customised only with a recorded reason.</p>
          </div>
          <Image
            className="spr-build-img"
            src="/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp"
            alt="A warehouse of boxes and pallets"
            width={1920}
            height={960}
          />
          <p className="spr-build-intro">Ten areas we work in on Spryker. The customisation inventory and upgrade position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="spr-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="spr-closing">Engineering process and QA: <Link href="/ecommerce-development/">eCommerce development</Link>.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section spr-page spr-navy">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Buying flows for company accounts</h2>
            <p className="lead">Quick order, CSV upload, budgets and purchase orders are the B2B conversion rate.</p>
          </div>
          <div className="spr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="spr-journey-item">
                <h4 className="spr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right spr-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="spr-conv-grid">
            {conversionCards.map((c) => (
              <article className="spr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list spr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="spr-closing spr-closing-navy">Approval flows changed against evidence, using our <Link href="/conversion-rate-optimization/">CRO method</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>ERP, PIM and the systems around Spryker</h2>
            <p className="lead">Spryker is only as good as the ERP, PIM and OMS feeding it. Integrations are the product.</p>
          </div>
          <div className="spr-stack-grid">
            {stackCards.map((c) => (
              <article className="spr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spr-closing">Every integration is a contract and a failure mode. We keep the stack as small as the model allows.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Pilot first, scale second</h2>
            <p className="lead">A pilot account group with correct prices beats a big-bang launch with wrong ones.</p>
          </div>
          <div className="spr-steps-grid">
            {steps.map((s) => (
              <article className="spr-step-card" key={s.num}>
                <p className="spr-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="spr-closing">Adoption is the metric integrators forget and finance remembers.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>What Spryker is for</h2>
            <p className="lead">B2B digitisation, marketplaces, spare parts or several countries — choose the model.</p>
          </div>
          <div className="spr-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`spr-compare-row${i % 2 === 1 ? " spr-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why manufacturers and distributors use us</h2>
            <p className="lead">Model before modules, ERP truth, and adoption treated as a deliverable.</p>
          </div>
          <div className="spr-why-grid">
            {whyUs.map((w, i) => (
              <article className="spr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Spryker scenarios</h2>
            <p className="lead">Worked examples of typical programmes. Illustrative scenarios, not named client results.</p>
          </div>
          <div className="spr-case-grid">
            {cases.map((c) => (
              <article className="spr-case-card" key={c.name}>
                <Image
                  className="spr-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="spr-case-sub">{c.sub}</p>
                <div>
                  <p className="spr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="spr-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="spr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="spr-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="spr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="spr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="spr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row spr-case-btns">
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
      <section className="section spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Spryker FAQs</h2>
            <p className="lead">Cost, headless, SAP and Adobe comparisons answered. More on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section spr-page final-cta-blue spr-cta">
        <div className="container">
          <h2>Is your model complex enough for Spryker?</h2>
          <p className="lead">Describe your accounts, price lists, merchants and ERP. We will tell you whether Spryker fits, what a pilot should contain, and what it will really take to run.</p>
          <div className="btn-row spr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spryker audit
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
