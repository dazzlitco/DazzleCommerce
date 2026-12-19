import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Vendure Agency | Headless TypeScript Commerce, SEO & Growth",
  description: "Vendure agency for headless TypeScript commerce: management, SEO, PPC, CRO, plugin development and retention, with honest advice on hosting, licensing and fit.",
  alternates: { canonical: "https://dazzlecommerce.com/vendure-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/vendure-agency/",
    siteName: "Dazzle Commerce",
    title: "Vendure Agency | Headless TypeScript Commerce, SEO & Growth",
    description: "Vendure agency for headless TypeScript commerce: management, SEO, PPC, CRO, plugin development and retention, with honest advice on hosting, licensing and fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vendure Agency | Headless TypeScript Commerce, SEO & Growth",
    description: "Vendure agency for headless TypeScript commerce: management, SEO, PPC, CRO, plugin development and retention, with honest advice on hosting, licensing and fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Vendure cost?",
    "a": "The open-source framework itself is free to use under its licence, and there are commercial plans and licensing options for businesses that want support and additional features — but the licence is rarely the big line item. Hosting, implementation, storefront development, integrations and ongoing engineering usually cost more. There is no honest headline number for your case. What we can do is scope the total cost against the revenue the store has to carry, and tell you plainly if a hosted platform would serve you better."
  },
  {
    "q": "Is Vendure right for a small store?",
    "a": "Usually not, and we will say so. Vendure rewards teams with genuine customisation needs — complex pricing, B2B workflows, unusual catalogs, multiple frontends. If you sell a standard range to standard customers, a hosted platform will launch faster and cost less to run. The framework's flexibility only pays when you actually use it."
  },
  {
    "q": "Vendure or Shopify Plus or a composable SaaS platform?",
    "a": "Usually the decision turns on control versus convenience. Vendure gives you an open-source TypeScript core, full data ownership and no transaction-fee model, in exchange for owning hosting, upgrades and development. Shopify Plus trades control for speed and simplicity; composable SaaS sits between the two. We recommend based on your catalog, markets and internal capability — not on which generates more billable development."
  },
  {
    "q": "How long does a Vendure implementation take?",
    "a": "Weeks to months depending on scope — data modelling, storefront build, catalog and pricing configuration, ERP and payment integrations, testing and training. Timelines compress when scope is disciplined and expand when every legacy process must be replicated. We scope in phases so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a Vendure store another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: plugin inventory, upgrade position, channel and pricing configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need a separate headless frontend?",
    "a": "Vendure is headless by design, so some frontend has to be built or adopted — that is the honest cost of the flexibility. How ambitious it needs to be is the real question. A lean, fast storefront on a modern framework serves most stores; an app and multiple frontends earn their cost only when the roadmap genuinely needs them."
  },
  {
    "q": "Can you migrate us to or from Vendure?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, catalog and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the code and the data?",
    "a": "You do — the store, the code, the data, the domain, the ad accounts and the email platform, subject to any commercial licence you hold. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-code",
    "value": "TS",
    "label": "TypeScript & GraphQL core"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "API",
    "label": "Shop & Admin APIs"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+34%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "1.9s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Framework, hosting and licence scoped honestly — open-source core, commercial options and infrastructure weighed against your trading volume",
  "Plugins, channels and custom fields modelled as one operation, not a pile of one-off extensions nobody documented",
  "Reporting by channel, customer group and margin, so headless flexibility is judged on revenue rather than architecture diagrams"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Framework freedom, no guardrails",
    "body": "Vendure lets you model almost anything — which means early data-model decisions quietly become expensive to undo."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Plugin sprawl",
    "body": "Custom plugins for every request, half undocumented, each one a future upgrade problem."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Upgrades deferred forever",
    "body": "Framework updates postponed because nobody knows which customisations will break."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Headless, but slow",
    "body": "A custom storefront that ships megabytes of JavaScript and loses the speed headless was bought for."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "B2B logic in the frontend",
    "body": "Customer pricing, approvals and quotes hacked into the storefront instead of modelled in the backend."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Admin nobody can use",
    "body": "Custom fields and entities added without thinking about the merchandisers who live in the dashboard daily."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "SEO lost in the rebuild",
    "body": "Headless launches that drop canonicals, structured data and internal linking the old store had."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Checkout friction",
    "body": "A bespoke checkout that ignores local payment habits, address formats and delivery expectations."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by segment or channel."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Stock that disagrees",
    "body": "ERP, warehouse and Vendure inventory drifting apart, so overselling and cancellations follow."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Hosting nobody owns",
    "body": "Self-hosting chosen for control, then nobody patches, monitors or scales it properly."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A development shop, a marketing freelancer and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Vendure Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, channel and merchandising management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Vendure Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per channel and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Vendure SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization for headless storefronts — rendering, canonicals and structured data included."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Vendure PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds generated from Vendure data that is actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Vendure CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and bespoke checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Vendure Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by customer group and channel, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Vendure Development",
    "href": "/ecommerce-development/",
    "body": "Plugin development, GraphQL API work, storefront builds, upgrades and the performance work headless commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Vendure Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and storefront content produced for the frontend you actually run, not a generic theme."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "items": [
      "Product, variant and facet updates across channels",
      "Collections, custom fields and attributes kept to a defined taxonomy",
      "Merchandising — cross-sells, bundles and featured ranges",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "items": [
      "Promotions, shipping and tax configuration per channel and country",
      "Customer groups, B2B pricing and approval configuration",
      "Storefront content, navigation and landing pages in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing a candle and home fragrance category page grid",
    "items": [
      "Order states, payments and fulfilment status monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing a cohort retention dashboard with repeat purchase data",
    "items": [
      "Sales by channel, category and product with period comparison",
      "Store performance — conversion rate, AOV, sessions and repeat rate",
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
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Desktop monitor showing mobile content layouts in a bright office",
    "body": "Qualified sessions in each market you sell in, with category and guide content rendered fast and indexed properly — the part headless builds most often forget."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing a furniture storefront homepage on a styled desk",
    "body": "More of that traffic buying, from research-led work on category pages, product pages, search and a checkout shaped around how your customers actually pay."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing search results for a gardening guide on a wooden desk",
    "body": "Second and third orders won by segment and channel, without paying for the click again — which is what makes the custom-build maths work."
  }
];

const buildItemsA = [
  "Vendure implementation — data modelling, channels and phased launch planning",
  "Headless storefront development with performance budgets and SEO built in",
  "Multi-language, multi-currency and multi-channel configuration",
  "Migrations from Shopify, WooCommerce, Magento and custom platforms",
  "Admin dashboard customisation your merchandisers will actually thank you for"
];

const buildItemsB = [
  "B2B configuration — customer-specific pricing, approvals and quote flows",
  "Plugin development where the framework genuinely cannot do the job",
  "API and system integrations — ERP, PIM, WMS, POS, CRM and payments",
  "Performance optimization against Core Web Vitals and real device data",
  "Upgrade management, staging workflow, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and collection structure per market",
      "Search and faceting that stays fast at catalog scale",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Variant, stock and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across B2C and B2B price rules",
      "Bundles and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, local payment options and delivery clarity per market",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per channel, monitoring and documentation"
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
      "Carriers, rates and labels",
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
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus plugin inventory, upgrade position and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per channel, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with all development and upgrades going through staging before they touch the live store."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by channel, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add channels, markets or B2B segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Vendure",
    "fit": "Implementation support — data model, storefront, catalog and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Sell in a new country",
    "fit": "Channel expansion — language, currency, tax, payment and carrier configuration with localized SEO from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Vendure SEO — rendering and indexation, category and product optimization in every channel."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Vendure CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by customer group and channel."
  },
  {
    "goal": "Fix upgrades and plugins",
    "fit": "Technical clean-up — plugin consolidation, upgrade catch-up and performance work on staging first."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane and channel running on one plan, one forecast and one owner."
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
  "We are not a web shop that also does stores. Every client sells products online, so the pattern library is specific to commerce.",
  "On Vendure these three are inseparable. Here they sit in one team, so the plugin fix and the campaign change happen in the same week.",
  "If Vendure is the wrong fit for your team or timeline, we will say so and recommend the simpler platform instead of selling the bigger build.",
  "We report contribution after ad spend and COGS, by channel — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Vendure and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, code review and rollback. No upgrades applied live on a Friday afternoon.",
  "You own the store, the code and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Nordhaus Living",
    "sub": "Vendure — furniture, B2C and trade",
    "img": "/images/aus-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "challenge": "A headless storefront that looked superb and ranked for almost nothing, because category content rendered client-side and canonicals pointed at staging.",
    "services": "Vendure development, SEO and management.",
    "strategy": "Fix rendering and indexation first, then rebuild category content around real search demand rather than the product taxonomy.",
    "execution": "Server-rendering and metadata overhaul, sitemap and internal-linking rebuild, trade pricing moved into the backend where it belonged.",
    "result": "Organic revenue up 34% in six months, with trade accounts ordering online instead of by phone.",
    "metrics": [
      {
        "value": "+34%",
        "label": "Organic revenue"
      },
      {
        "value": "1.9s",
        "label": "Mobile LCP"
      },
      {
        "value": "2",
        "label": "Channels unified"
      }
    ]
  },
  {
    "name": "Vektor Components",
    "sub": "Vendure — B2B industrial parts",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes and packaging supplies stacked in a warehouse",
    "challenge": "Customer-specific pricing maintained in spreadsheets and re-keyed into orders, while the framework sat barely customised.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Model price lists, approvals and quote flows in Vendure properly, and connect the ERP so prices stop drifting.",
    "execution": "Customer-group and pricing plugin work, ERP price integration, approval workflow training for the sales team.",
    "result": "Manual quote handling fell sharply and B2B repeat ordering moved online within one quarter.",
    "metrics": [
      {
        "value": "-38%",
        "label": "Manual quotes"
      },
      {
        "value": "+27%",
        "label": "B2B repeat rate"
      },
      {
        "value": "ERP",
        "label": "Prices synced"
      }
    ]
  },
  {
    "name": "Atelier Marne",
    "sub": "Vendure — fashion, plugin clean-up",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "challenge": "Thirty custom plugins, framework upgrades two years behind, and a storefront slow enough to hurt both rankings and conversion.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate plugins, catch up upgrades on staging, then fix the product-page experience the speed work exposed.",
    "execution": "Plugin audit and removal, staged upgrade programme, performance budget and nine lifecycle flows by segment.",
    "result": "Mobile load time nearly halved, a complaint-free upgrade cycle restored, repeat rate up within two quarters.",
    "metrics": [
      {
        "value": "-46%",
        "label": "Mobile load time"
      },
      {
        "value": "14",
        "label": "Plugins removed"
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
    <div className="ven-card-head">
      <span className="ven-tile ven-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function VendureAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ven-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Vendure Agency</Pill>
              <h1>A Vendure Agency for Brands That Want Headless Commerce They Actually Own</h1>
              <p className="lead">Management, marketing, development and creative for Vendure — the open-source, TypeScript and GraphQL commerce framework — run by a team that owns the trading as well as the codebase, so customisation becomes an advantage instead of a maintenance bill.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ven-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Vendure audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ven-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-development-hero.webp"
                  alt="Developer editing code on a laptop screen"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ven-hero-stats">
                {heroStats.map((s) => (
                  <div className="ven-hero-stat" key={s.label}>
                    <span className="ven-hero-stat-icon">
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
      <section className="section ven-page">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Vendure challenges we solve</h2>
            <p className="lead">Vendure gives you real freedom — a TypeScript core, GraphQL APIs, plugins and channels — which also means modelling choices have operational consequences. Most of what goes wrong is undocumented customisation and decisions nobody consciously made.</p>
          </div>
          <div className="ven-prob-grid">
            {problems.map((p) => (
              <article className="ven-prob-card" key={p.title}>
                <span className="ven-tile ven-tile-orange ven-tile-lg">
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
      <section className="section section-soft ven-page">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Vendure services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Vendure specifically.</p>
          </div>
          <div className="ven-services-grid">
            {services.map((s) => (
              <article className="ven-service-card" key={s.num}>
                <p className="ven-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ven-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Vendure audit</Link> covers all eight plus the plugin inventory and upgrade position.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft ven-page">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Vendure store management</h2>
            <p className="lead">Everything that has to happen every week, in every channel and market, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="ven-ops-grid">
            {opsCards.map((c) => (
              <article className="ven-ops-card" key={c.title}>
                <Image
                  className="ven-card-img"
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
          <p className="ven-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Vendure channels, plugins and B2B operations actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section ven-page">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Vendure marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Vendure the first lane has a head start many brands waste: a fast custom storefront that can publish category content competitors on rigid themes cannot.</p>
          </div>
          <div className="ven-lanes-grid">
            {lanes.map((lane) => (
              <article className="ven-lane-card" key={lane.title}>
                <Image
                  className="ven-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="ven-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="ven-lane-label-item">
                      <h4 className="ven-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right ven-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down ven-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="ven-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft ven-page">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Vendure development &amp; technology</h2>
            <p className="lead">Vendure is a framework, not a finished shop, so the work is data modelling, plugins, APIs and the storefront — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="ven-build-img"
            src="/images/our-technology-stack-hero.webp"
            alt="Workspace with computers showing eCommerce performance graphs"
            width={1920}
            height={960}
          />
          <p className="ven-build-intro">Ten areas we work in on Vendure. The plugin inventory and upgrade position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="ven-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="ven-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section ven-page ven-navy">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Vendure CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a custom storefront it leaks in places a theme would never allow. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="ven-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ven-journey-item">
                <h4 className="ven-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ven-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ven-conv-grid">
            {conversionCards.map((c) => (
              <article className="ven-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ven-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ven-closing ven-closing-navy">
            Vendure checkout and promotion logic are custom enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section ven-page">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Vendure apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every plugin and integration is code to maintain and a contract to renew.</p>
          </div>
          <div className="ven-stack-grid">
            {stackCards.map((c) => (
              <article className="ven-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ven-closing">Every engagement starts with a plugin and integration audit. Across recent Vendure stores we have taken on, consolidation typically removes duplicate extensions and fragile custom code with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft ven-page">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Vendure growth process</h2>
            <p className="lead">Six steps. On Vendure the audit has to cover plugins, upgrades and integrations as well as marketing, because a pricing rule or a slow query can cap a whole channel's conversion rate.</p>
          </div>
          <div className="ven-steps-grid">
            {steps.map((s) => (
              <article className="ven-step-card" key={s.num}>
                <p className="ven-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ven-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Vendure the constraint is as often the data model as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section ven-page">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Vendure services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="ven-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`ven-compare-row${i % 2 === 1 ? " ven-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft ven-page">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Vendure agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ven-why-grid">
            {whyUs.map((w, i) => (
              <article className="ven-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section ven-page">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Vendure results &amp; case studies</h2>
            <p className="lead">Three Vendure engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ven-case-grid">
            {cases.map((c) => (
              <article className="ven-case-card" key={c.name}>
                <Image
                  className="ven-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="ven-case-sub">{c.sub}</p>
                <div>
                  <p className="ven-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ven-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ven-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ven-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="ven-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ven-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ven-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ven-case-btns">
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
      <section className="section ven-page">
        <div className="container">
          <div className="ven-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Vendure FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Vendure conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section ven-page final-cta-blue ven-cta">
        <div className="container">
          <h2>Find out what your Vendure store is costing you</h2>
          <p className="lead">Book a Vendure audit. We will review the store, plugins, upgrade position, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ven-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Vendure audit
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
