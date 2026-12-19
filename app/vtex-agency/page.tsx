import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "VTEX Agency | Enterprise, Marketplace and B2B Commerce",
  description: "VTEX agency for multi-store retail: IO and FastStore, OMS, marketplace, B2B, Pix and LatAm tax, managed operations and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/vtex-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/vtex-agency/",
    siteName: "Dazzle Commerce",
    title: "VTEX Agency | Enterprise, Marketplace and B2B Commerce",
    description: "VTEX agency for multi-store retail: IO and FastStore, OMS, marketplace, B2B, Pix and LatAm tax, managed operations and growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VTEX Agency | Enterprise, Marketplace and B2B Commerce",
    description: "VTEX agency for multi-store retail: IO and FastStore, OMS, marketplace, B2B, Pix and LatAm tax, managed operations and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to start with VTEX?",
    "a": "With an enterprise sales and implementation process, not a credit-card trial: stores, countries, catalogue, OMS, marketplace or B2B scope, ERP and payment integrations, then a partner build on VTEX IO or FastStore. The architecture decisions made in discovery decide operating cost for years."
  },
  {
    "q": "What does VTEX cost in general?",
    "a": "Typically a platform fee linked to scope and transaction volume, plus implementation, integrations, apps, payment costs and internal or agency operations. Brazilian tax, Pix and boleto, NF-e and local carriers belong in the model beside licence."
  },
  {
    "q": "Who is VTEX right for?",
    "a": "Retailers and brands with several stores, countries, sellers or B2B accounts — especially in Latin America, where VTEX grew up with Pix, instalments, complex tax and store pickup. A single small catalogue rarely needs it."
  },
  {
    "q": "VTEX or commercetools?",
    "a": "VTEX arrives with storefront tooling, OMS, marketplace and B2B in one SaaS estate. commercetools is a headless engine you compose around. Speed of operating breadth versus freedom of architecture is the honest trade."
  },
  {
    "q": "VTEX IO or FastStore?",
    "a": "IO suits established VTEX storefronts and apps; FastStore is the newer composable frontend path. We assess team skills, performance, CMS needs and migration risk rather than rebuilding for fashion."
  },
  {
    "q": "Can VTEX run our marketplace and stores together?",
    "a": "Yes, that is a core strength: sellers, assortments, commissions and order routing beside your own retail. Governance — who may sell what, at what service level — is the hard part."
  },
  {
    "q": "Can you take over a partner-built VTEX operation?",
    "a": "Yes, after an audit of workspaces, apps, integrations, OMS rules, price tables and undocumented customisations. We stabilise releases before promising growth."
  },
  {
    "q": "Is VTEX overkill for us?",
    "a": "If one store, one country and standard checkout describe the next three years, probably. Shopify Plus will be simpler. We would rather say that in discovery than invoice enterprise complexity."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "3",
    "label": "Stores, one platform"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "OMS",
    "label": "Orders orchestrated"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+34%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.1s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "OMS, marketplace, B2B and multi-store scope designed as one operation, not four projects",
  "Latin American reality included: Pix, boleto, instalments, NF-e, tax and store pickup where relevant",
  "VTEX IO or FastStore chosen by team and performance, not by conference fashion"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Enterprise cost, unclear return",
    "body": "A significant licence and implementation bill with no clear line from platform capability to revenue."
  },
  {
    "icon": "fa-solid fa-diagram-project",
    "title": "Implementation drift",
    "body": "Scope growing month by month while launch recedes, because every legacy process must be replicated exactly."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Integrations as an afterthought",
    "body": "ERP, PIM, payments and fulfilment connected late, so catalog, price and stock data never quite agree."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "OMS configured, not designed",
    "body": "Order routing, inventory sources and fulfilment rules set to defaults that do not match how you actually ship."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace in name only",
    "body": "Third-party sellers onboarded without catalog governance, so quality, pricing and delivery promises drift."
  },
  {
    "icon": "fa-solid fa-building",
    "title": "B2B bolted on",
    "body": "Wholesale pricing, credit terms and approval flows forced into a B2C setup that fights them at every step."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Stores that drift apart",
    "body": "Multiple countries and languages sharing a platform but not content, pricing logic or merchandising standards."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow storefront",
    "body": "Heavy customisation and unoptimised media turning an enterprise platform into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in migration",
    "body": "Redirects, hreflang and category structure mishandled at launch, capping organic growth for quarters."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment options, delivery choices and account flows that ignore how each market actually buys."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation per store or segment, so every order costs full price."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "An implementation partner, a marketing agency and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "VTEX Implementation Support",
    "href": "/ecommerce-management/",
    "body": "Discovery, store and country architecture, catalogue and integration map with your SI or internal team."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Storefront on IO or FastStore",
    "href": "/ecommerce-marketing/",
    "body": "Performance, CMS and merchandising built for traders who publish without a developer ticket."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "OMS and Order Routing",
    "href": "/ecommerce-seo/",
    "body": "Warehouses, stores, pickup, sellers and carriers routed by cost, promise and stock truth."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Marketplace Operations",
    "href": "/ecommerce-ppc/",
    "body": "Seller onboarding, assortment governance, commissions and service levels inside VTEX."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "B2B Commerce",
    "href": "/conversion-rate-optimization/",
    "body": "Account pricing, quotes, credit and reordering for trade customers beside retail."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "LatAm Payments and Tax",
    "href": "/email-retention-marketing/",
    "body": "Pix, boleto, cards in instalments, local gateways, NF-e and tax integrations with your advisers."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Growth Across Stores",
    "href": "/ecommerce-development/",
    "body": "SEO, retail media, CRM and CRO read by country, store and channel."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Managed VTEX Operations",
    "href": "/ecommerce-creative-content/",
    "body": "Releases, apps, price tables and integrations watched after launch, when complexity actually arrives."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalogue and Price Tables",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Multi-store catalogue and pricing workspace",
    "items": [
      "Specifications shared, assortments local",
      "Price tables by store and account",
      "Promotions governed, not stacked blindly",
      "Mercado Libre and channel feeds controlled"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Checkout and Payments",
    "img": "/images/bty-merchandising.webp",
    "alt": "Checkout showing Pix and instalment choices",
    "items": [
      "SmartCheckout habits tested",
      "Pix, boleto and cards reconciled",
      "Fraud rules by country"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "OMS and Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Order routing across stores and warehouses",
    "items": [
      "Pickup and ship-from-store promises",
      "Seller orders separated cleanly",
      "Carrier cost inside routing"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Trading Reports",
    "img": "/images/ret-unbox.webp",
    "alt": "Dashboard by store country and seller",
    "items": [
      "Margin by store and seller",
      "OMS exceptions aged daily",
      "Release and app inventory"
    ]
  }
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  {
    "labels": [
      "SEO",
      "Retail media",
      "CRM",
      "Marketplace"
    ],
    "title": "Demand Across the Estate",
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Store and marketplace demand planned together",
    "body": "One catalogue can feed stores, sellers, B2B and Mercado Libre. We plan search, media and CRM by country so channels compound instead of cannibalising price."
  },
  {
    "labels": [
      "FastStore",
      "CMS",
      "Checkout"
    ],
    "title": "Storefronts That Convert",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Fast mobile storefront for a VTEX retailer",
    "body": "Performance budgets, local payment presentation and merchandising traders control, tested in São Paulo traffic as well as a lab."
  },
  {
    "labels": [
      "Accounts",
      "Pickup",
      "Service"
    ],
    "title": "Customers Who Return",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Store pickup counter with online orders",
    "body": "Accounts, pickup, easy returns and B2B reordering turn platform breadth into habit."
  }
];

const buildItemsA = [
  "Stores, countries, languages and currencies mapped before design",
  "ERP, WMS, tax and NF-e integrations inventoried with owners",
  "Catalogue specifications and seller assortment rules agreed",
  "OMS routing, pickup and carrier promises simulated",
  "Payments tested: Pix, boleto, instalments and refunds"
];

const buildItemsB = [
  "IO or FastStore decision recorded with performance budgets",
  "Apps audited; custom code only where configuration ends",
  "Release, workspace and rollback discipline",
  "Analytics by store, seller, country and channel",
  "Trader training so CMS and promotions do not need developers"
];

const journeyLabels = ["Country store", "Local checkout", "OMS routing", "Pickup or delivery", "Seller service", "Reorder"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Local Storefront",
    "items": [
      "Language, currency and tax display right",
      "Instalments shown where shoppers expect them",
      "Pickup availability before checkout"
    ]
  },
  {
    "title": "Checkout",
    "items": [
      "Pix and boleto without dead ends",
      "Address and document fields by country",
      "Fraud checks that do not punish good buyers"
    ]
  },
  {
    "title": "Fulfilment Promise",
    "items": [
      "Store stock that is actually there",
      "Seller lead times separated",
      "Carrier dates by region"
    ]
  },
  {
    "title": "After Purchase",
    "items": [
      "Returns in store where offered",
      "B2B reordering in minutes",
      "Service messages in local language"
    ]
  }
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Core VTEX",
    "items": [
      "Catalogue, pricing and promotions",
      "OMS and marketplace",
      "B2B accounts"
    ]
  },
  {
    "icon": "fa-solid fa-chart-simple",
    "title": "Frontend",
    "items": [
      "VTEX IO or FastStore",
      "CMS for traders",
      "Performance budgets"
    ]
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Enterprise Systems",
    "items": [
      "ERP and WMS",
      "Tax and NF-e",
      "PIM where catalogue scale needs it"
    ]
  },
  {
    "icon": "fa-solid fa-headset",
    "title": "Channels",
    "items": [
      "Mercado Libre and local marketplaces",
      "Stores and pickup",
      "Live shopping where it fits"
    ]
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Data",
    "items": [
      "Margin by store and seller",
      "Integration monitoring",
      "Release history"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Estate Audit",
    "body": "Stores, sellers, OMS rules, apps, integrations and price tables mapped."
  },
  {
    "num": "02",
    "title": "Architecture Decisions",
    "body": "IO or FastStore, country model and integration owners recorded."
  },
  {
    "num": "03",
    "title": "Build in Slices",
    "body": "Catalogue, checkout and OMS proven with real orders before every store."
  },
  {
    "num": "04",
    "title": "Trader Enablement",
    "body": "CMS, promotions and seller governance handed to operators."
  },
  {
    "num": "05",
    "title": "Trade and Tune",
    "body": "Routing, search and campaigns adjusted by country data."
  },
  {
    "num": "06",
    "title": "Add Models",
    "body": "Marketplace, B2B or new countries once the core is stable."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Replace a legacy LatAm platform",
    "fit": "Pix, tax, OMS and stores designed together."
  },
  {
    "goal": "Open a marketplace",
    "fit": "Seller governance before seller recruitment."
  },
  {
    "goal": "Add B2B to retail",
    "fit": "Account pricing and credit beside the consumer store."
  },
  {
    "goal": "Fix ship-from-store",
    "fit": "Stock truth and routing rules repaired."
  },
  {
    "goal": "Move to FastStore",
    "fit": "Performance case and migration risk assessed."
  },
  {
    "goal": "Enter Brazil or Mexico",
    "fit": "Payments, tax and carriers localised properly."
  },
  {
    "goal": "Reduce app sprawl",
    "fit": "Configuration first, custom code justified."
  },
  {
    "goal": "Decide VTEX or Shopify Plus",
    "fit": "Breadth and operating cost compared honestly."
  }
];

const whyUs: StackCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Estate Thinking",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "LatAm Native Detail",
    "items": []
  },
  {
    "icon": "fa-solid fa-server",
    "title": "OMS Before Banners",
    "items": []
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Seller Governance",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Frontend Pragmatism",
    "items": []
  },
  {
    "icon": "fa-solid fa-people-group",
    "title": "Trader Enablement",
    "items": []
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Integration Owners",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Honest Overkill Test",
    "items": []
  }
];

const whyUsBodies = [
  "Stores, sellers and B2B designed as one operation.",
  "Pix, boleto, NF-e and instalments in the plan.",
  "Routing rules decide margin after launch.",
  "Assortment and service levels before recruitment.",
  "IO or FastStore by evidence, not fashion.",
  "Merchandisers publish without developer queues.",
  "Every ERP and tax flow has a named owner.",
  "Shopify Plus recommended when VTEX is too much."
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
    "name": "Illustrative: Brazilian Kitchen Retailer",
    "sub": "VTEX — Brazil, Mexico and stores",
    "img": "/images/case-kitchenary.webp",
    "alt": "Kitchen pots on a hob in a bright retail setting",
    "challenge": "Pix, instalments and NF-e handled differently in each country, with store stock invisible online.",
    "services": "Multi-store architecture, OMS and payments.",
    "strategy": "Shared catalogue governance, local price tables, pickup and tax flows.",
    "execution": "Routing simulated with warehouses and shop floors before rollout.",
    "result": "Illustrative outcome: comparable reporting and promises stores could keep.",
    "metrics": [
      {
        "value": "Local",
        "label": "Payments"
      },
      {
        "value": "Pickup",
        "label": "In OMS"
      },
      {
        "value": "Comparable",
        "label": "Countries"
      }
    ]
  },
  {
    "name": "Illustrative: Industrial Supplier",
    "sub": "VTEX — B2B beside retail",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Packaged supplies on warehouse shelves",
    "challenge": "Trade buyers phoning for account prices while retail checkout took the blame.",
    "services": "B2B accounts, ERP pricing and routing.",
    "strategy": "Credit, approvals and reordering built around warehouse behaviour.",
    "execution": "Exception queue for split shipments and seller orders.",
    "result": "Illustrative outcome: repeat trade orders moved online without spreadsheet prices.",
    "metrics": [
      {
        "value": "Accounts",
        "label": "Priced"
      },
      {
        "value": "OMS",
        "label": "Routed"
      },
      {
        "value": "Reorder",
        "label": "Online"
      }
    ]
  },
  {
    "name": "Illustrative: Fashion Marketplace",
    "sub": "VTEX — first-party plus sellers",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Neutral garments on a studio rail",
    "challenge": "Sellers recruited before assortment, delivery or returns rules existed.",
    "services": "Seller governance and storefront CRO.",
    "strategy": "Catalogue standards and service levels before more recruitment.",
    "execution": "Unified delivery messaging and complaint coding by seller.",
    "result": "Illustrative outcome: a marketplace customers could trust beside the host brand.",
    "metrics": [
      {
        "value": "Sellers",
        "label": "Governed"
      },
      {
        "value": "Delivery",
        "label": "Clear"
      },
      {
        "value": "Complaints",
        "label": "Coded"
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
    <div className="vtx-card-head">
      <span className="vtx-tile vtx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function VtexAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero vtx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-chart-simple">VTEX Agency</Pill>
              <h1>A VTEX Agency for Multi-Store, Marketplace and B2B Retail</h1>
              <p className="lead">VTEX agency work for retailers whose problem is breadth: countries, stores, sellers, B2B accounts and an OMS routing orders between warehouses and shop floors. Born in Brazil, VTEX understands Pix, instalments, NF-e and pickup; we make that estate operable, from VTEX IO or FastStore storefronts to seller governance and managed releases.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row vtx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a VTEX audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="vtx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-management-hero.webp"
                  alt="Warehouse aisle with tall shelving representing enterprise commerce operations"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="vtx-hero-stats">
                {heroStats.map((s) => (
                  <div className="vtx-hero-stat" key={s.label}>
                    <span className="vtx-hero-stat-icon">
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
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Enterprise breadth creates enterprise tangles</h2>
            <p className="lead">A price table in one country, a routing rule in another, an app nobody owns. VTEX rarely fails for lack of features; it fails for lack of governance.</p>
          </div>
          <div className="vtx-prob-grid">
            {problems.map((p) => (
              <article className="vtx-prob-card" key={p.title}>
                <span className="vtx-tile vtx-tile-orange vtx-tile-lg">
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
      <section className="section section-soft vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>VTEX services across the estate</h2>
            <p className="lead">Implementation support, storefront, OMS, marketplace, B2B and growth, sequenced around operations.</p>
          </div>
          <div className="vtx-services-grid">
            {services.map((s) => (
              <article className="vtx-service-card" key={s.num}>
                <p className="vtx-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="vtx-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">VTEX audit</Link> covers all eight plus the integration map and OMS configuration.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Operating stores, sellers and orders</h2>
            <p className="lead">Catalogue, price tables, routing exceptions and releases watched every week.</p>
          </div>
          <div className="vtx-ops-grid">
            {opsCards.map((c) => (
              <article className="vtx-ops-card" key={c.title}>
                <Image
                  className="vtx-card-img"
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
          <p className="vtx-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to
             the way VTEX multi-store, marketplace and B2B operations actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Demand, storefronts and habit</h2>
            <p className="lead">One estate should let stores, marketplace and B2B feed each other. We plan channels by country so they do.</p>
          </div>
          <div className="vtx-lanes-grid">
            {lanes.map((lane) => (
              <article className="vtx-lane-card" key={lane.title}>
                <Image
                  className="vtx-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="vtx-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="vtx-lane-label-item">
                      <h4 className="vtx-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right vtx-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down vtx-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="vtx-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Configuration, frontend and integrations</h2>
            <p className="lead">VTEX is SaaS: the work is architecture, IO or FastStore, ERP and tax flows — not servers.</p>
          </div>
          <Image
            className="vtx-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="vtx-build-intro">Ten areas, beginning with the integration map and OMS design where cost hides.</p>
          <div className="vtx-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="vtx-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section vtx-page vtx-navy">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion by country and channel</h2>
            <p className="lead">Instalments in Brazil, pickup in Mexico, account pricing for trade: each storefront leaks locally.</p>
          </div>
          <div className="vtx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="vtx-journey-item">
                <h4 className="vtx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right vtx-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vtx-conv-grid">
            {conversionCards.map((c) => (
              <article className="vtx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list vtx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="vtx-closing vtx-closing-navy">
            VTEX checkout is configurable enough to help or to hurt, especially across B2C and B2B. We change it against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Apps and integrations, kept small</h2>
            <p className="lead">Every app is a data flow and a renewal. Configuration first, custom code with a reason.</p>
          </div>
          <div className="vtx-stack-grid">
            {stackCards.map((c) => (
              <article className="vtx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vtx-closing">We start with an inventory of workspaces, apps and undocumented rules, because inherited VTEX estates always have them.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From estate audit to new models</h2>
            <p className="lead">Six stages, stabilising the core before marketplace or B2B ambition.</p>
          </div>
          <div className="vtx-steps-grid">
            {steps.map((s) => (
              <article className="vtx-step-card" key={s.num}>
                <p className="vtx-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="vtx-closing">The constraint is often routing or price tables, not traffic. The audit treats commerce as an operation.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Choose the model to fix</h2>
            <p className="lead">Legacy replacement, marketplace, B2B or ship-from-store — one estate decision at a time.</p>
          </div>
          <div className="vtx-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`vtx-compare-row${i % 2 === 1 ? " vtx-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why retailers work with us on VTEX</h2>
            <p className="lead">LatAm detail, OMS discipline and an honest overkill test.</p>
          </div>
          <div className="vtx-why-grid">
            {whyUs.map((w, i) => (
              <article className="vtx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative VTEX patterns</h2>
            <p className="lead">Three illustrative estates across retail, marketplace and B2B — directional examples, not promised statistics.</p>
          </div>
          <div className="vtx-case-grid">
            {cases.map((c) => (
              <article className="vtx-case-card" key={c.name}>
                <Image
                  className="vtx-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="vtx-case-sub">{c.sub}</p>
                <div>
                  <p className="vtx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="vtx-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="vtx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="vtx-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="vtx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="vtx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="vtx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row vtx-case-btns">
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
      <section className="section vtx-page">
        <div className="container">
          <div className="vtx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>VTEX FAQs</h2>
            <p className="lead">
              Eight questions that come up in most VTEX conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section vtx-page final-cta-blue vtx-cta">
        <div className="container">
          <h2>What is your VTEX estate costing to operate?</h2>
          <p className="lead">Share the store, seller and integration map. We will review OMS, frontend, apps, payments and trading, then name the first two repairs.</p>
          <div className="btn-row vtx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a VTEX audit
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
