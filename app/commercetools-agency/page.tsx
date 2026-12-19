import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "commercetools Agency | Headless Commerce Management & Growth",
  description: "commercetools agency for headless enterprise commerce: API-first implementation support, storefront, SEO, PPC, CRO and retention, with honest pricing advice.",
  alternates: { canonical: "https://dazzlecommerce.com/commercetools-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/commercetools-agency/",
    siteName: "Dazzle Commerce",
    title: "commercetools Agency | Headless Commerce Management & Growth",
    description: "commercetools agency for headless enterprise commerce: API-first implementation support, storefront, SEO, PPC, CRO and retention, with honest pricing advice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "commercetools Agency | Headless Commerce Management & Growth",
    description: "commercetools agency for headless enterprise commerce: API-first implementation support, storefront, SEO, PPC, CRO and retention, with honest pricing advice.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does commercetools cost?",
    "a": "commercetools is priced as an enterprise platform, not a self-serve subscription. Pricing is quoted commercially and typically reflects your order volume, stores, countries and usage, on top of the storefront build, the rest of the composable stack, integrations and the team to run it. There is no honest headline number we can publish for your case. What we can do is scope the total cost — licence, build, stack, team — against the revenue the platform has to carry, and tell you plainly if a simpler platform would serve you better."
  },
  {
    "q": "Does commercetools include a storefront?",
    "a": "No — and that is the most important thing to understand before signing. commercetools is the commerce engine: catalog, pricing, cart, orders and APIs. The storefront, search, CMS and often checkout come from other products or a custom frontend you build and maintain. That flexibility is powerful, but it means budgeting for a frontend programme, not a theme install."
  },
  {
    "q": "Why choose commercetools over Shopify Plus or Adobe Commerce?",
    "a": "Usually for API-first composability at enterprise scale: multiple storefronts, channels, countries and B2B models on one engine, with each surrounding component chosen separately. The trade-off is cost and implementation effort. commercetools rewards a real programme with proper integration and punishes treating it like a store builder."
  },
  {
    "q": "How long does a commercetools implementation take?",
    "a": "Months, not weeks, for a serious build — discovery, architecture, frontend development, catalog and pricing configuration, ERP and payment integrations, testing and training. Timelines compress when scope is disciplined and expand when every legacy process must be replicated. We scope in phases so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a commercetools operation another partner built?",
    "a": "Yes. Onboarding starts with a documented audit: project configuration, frontend architecture, stack and integration inventory, catalog and pricing setup, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Can you migrate us to or from commercetools?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects per store and language, catalog and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves. Enterprise migrations fail on data and integrations more often than on design, so that is where the planning goes."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the commercetools project, the data, the domain, the ad accounts and the email platform, subject to your commercetools contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  },
  {
    "q": "Is commercetools overkill for our size?",
    "a": "Possibly, and we will say so. If you run one store, one market and straightforward fulfilment, a simpler platform will usually deliver the same revenue for a fraction of the total cost. commercetools earns its place when complexity is real: multiple storefronts or countries, B2B pricing, unusual channels, or a frontend roadmap a templated platform cannot carry. The audit answers this before any commitment."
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
  "Scoped honestly — commercetools is enterprise headless commerce with enterprise pricing and timelines, not a store builder",
  "Storefront, search, CMS, checkout and integrations run as one operation, not five disconnected vendors",
  "Reporting by store, channel and margin, so the composable stack has to justify itself in numbers"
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
    "title": "commercetools Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day catalog, merchandising and market management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "commercetools Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per store and channel."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "commercetools SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language and storefront you sell through."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "commercetools PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "commercetools CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "commercetools Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by store and segment, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "commercetools Development",
    "href": "/ecommerce-development/",
    "body": "Frontend development, API integrations and the performance work headless commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "commercetools Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and performance creative, localized properly rather than translated at the last minute."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "Retail shelving with headphones and audio products on wooden shelves",
    "items": [
      "Product, variant and pricing updates across stores and channels",
      "Categories and attributes kept to a defined taxonomy",
      "Merchandising — collections, kits, accessories and cross-sells",
      "Catalog data quality checks before it reaches the frontend"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped linen",
    "items": [
      "Price, tax and promotion configuration per store and channel",
      "B2B pricing, quotes and approval configuration",
      "Content updates — pages, banners and navigation in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "items": [
      "Order flow into OMS, ERP and fulfilment monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Order exceptions, cancellations and returns reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-report.webp",
    "alt": "Laptop showing analytics charts and bar graphs on a desk",
    "items": [
      "Sales by store, channel, category and product with period comparison",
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
    "body": "Qualified sessions in each market and channel you sell in, with category content written for that audience rather than translated as an afterthought."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing a furniture store product page with fabric options",
    "body": "More of that traffic buying, from research-led work on category pages, product pages, site search and a checkout that shows delivery options early."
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
    "body": "Second and third orders won by store and segment, without paying for the click again — which is what makes enterprise platform maths work."
  }
];

const buildItemsA = [
  "commercetools implementation support — discovery, scoping and phased launch planning",
  "Headless storefront development with performance and SEO budgets",
  "Multi-store, multi-language and multi-currency configuration",
  "Migrations to and from Shopify Plus, Adobe Commerce and custom platforms",
  "Composable stack selection — search, CMS, checkout and PIM chosen on evidence"
];

const buildItemsB = [
  "B2B configuration — price lists, quotes, approvals and sales-rep flows",
  "API and system integrations — ERP, PIM, OMS, WMS, POS, CRM and payments",
  "Frontend release management, staging workflow and monitoring",
  "Performance optimization against Core Web Vitals and real device data",
  "Incident response and vendor coordination across the whole stack"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and menu structure per store",
      "Site search and filtering that stays fast",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Specification, stock and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across B2C and B2B price lists",
      "Accessories and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, payment options and delivery clarity per market",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per storefront, monitoring and documentation"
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
      "Inventory and order orchestration",
      "Carriers, rates and labels",
      "Fulfilment, pickup and 3PL connections"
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
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus frontend architecture, stack map and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per store and channel, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with all development going through staging before it touches a live storefront."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by store and channel, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add stores, channels or B2B segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on commercetools",
    "fit": "Implementation support — scoping, stack selection, storefront, catalog and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Sell in a new country",
    "fit": "Multi-store expansion — store, language, currency, tax and carrier configuration with localized SEO from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "commercetools SEO — rendering, hreflang, category and product optimization in every storefront."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "commercetools CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by store, channel and segment."
  },
  {
    "goal": "Simplify the stack",
    "fit": "Composable clean-up — vendor consolidation, integration repair and frontend performance work."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane, store and channel running on one plan, one forecast and one owner."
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
  "On commercetools these three are inseparable. Here they sit in one team, so the integration fix and the campaign change happen in the same week.",
  "If commercetools is overkill for your operation, we will say so and recommend the simpler platform instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by store and channel — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, commercetools and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, code review and rollback. No frontend releases pushed live on a Friday afternoon.",
  "You own the account and the data. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Nordhaus Group",
    "sub": "commercetools — home goods, four countries",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "challenge": "Four country storefronts on disconnected setups, with pricing and content drifting and no shared view of performance.",
    "services": "commercetools management, SEO and development.",
    "strategy": "Use one engine behind localised frontends — shared catalog governance with local pricing, content and carriers per country.",
    "execution": "Store consolidation onto one commercetools project, hreflang and category rebuild, feed and tracking reconciliation per store.",
    "result": "Organic revenue up 28% across the four stores in nine months, with reporting finally comparable between countries.",
    "metrics": [
      {
        "value": "+28%",
        "label": "Organic revenue"
      },
      {
        "value": "4",
        "label": "Stores unified"
      },
      {
        "value": "1.9s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Vector Industrial",
    "sub": "commercetools — B2B and B2C supplies",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "challenge": "Wholesale orders forced through a retail checkout, with price lists maintained in spreadsheets and constant order exceptions.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Configure B2B properly — price lists, quotes and approvals — and design order flow around real warehouse behaviour.",
    "execution": "B2B storefront and approval flows, ERP price integration, order-routing rebuild and exception dashboard.",
    "result": "Manual order handling fell sharply, B2B repeat ordering moved online, and delivery promises became reliable enough to publish.",
    "metrics": [
      {
        "value": "-44%",
        "label": "Manual orders"
      },
      {
        "value": "+27%",
        "label": "B2B repeat rate"
      },
      {
        "value": "API",
        "label": "Orders orchestrated"
      }
    ]
  },
  {
    "name": "Maison Verre",
    "sub": "commercetools — beauty, stack clean-up",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare dropper bottles and a cream jar with wooden lids on marble",
    "challenge": "A composable stack that had grown to eleven vendors, with overlapping search and personalization tools and a slow frontend.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate the stack before growing it, then fix the customer experience the performance work exposed.",
    "execution": "Vendor audit and consolidation, frontend performance budget, unified search and nine lifecycle flows by segment.",
    "result": "Stack cost down, mobile load time nearly halved, and repeat purchase rate up within two quarters.",
    "metrics": [
      {
        "value": "-31%",
        "label": "Stack cost"
      },
      {
        "value": "-46%",
        "label": "Mobile load time"
      },
      {
        "value": "+23%",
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
              <h1>A commercetools Agency for Headless Commerce That Has to Earn Its Complexity</h1>
              <p className="lead">Management, marketing, development and creative for commercetools — built around what the platform actually is: an API-first, composable commerce engine with no storefront of its own, run by a team that owns both the trading and the technology it depends on.</p>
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
            <h2>commercetools challenges we solve</h2>
            <p className="lead">commercetools gives you a powerful commerce engine and deliberately leaves the storefront to you. That freedom is the point — and also where most of the cost, risk and disappointment lives when the surrounding stack is chosen carelessly.</p>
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
            <h2>Our commercetools services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on commercetools specifically.</p>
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
            <h2>commercetools store management</h2>
            <p className="lead">Everything that has to happen every week, in every store and channel, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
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
            <h2>commercetools marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On commercetools the first lane has a head start most brands waste: one engine behind every storefront and channel means each can be grown on its own terms instead of competing for disconnected budgets.</p>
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
            <h2>commercetools development &amp; technology</h2>
            <p className="lead">commercetools is API-first, so the work is architecture, frontend and integration rather than themes — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="cmt-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="cmt-build-intro">Ten areas we work in on commercetools. The stack map and integration inventory are where most engagements start, because they are usually where cost and operational risk quietly accumulate.</p>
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
            <h2>commercetools CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a multi-storefront operation it leaks in several markets and channels at once. We measure which step and which store leaks most before changing anything.</p>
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
            <h2>commercetools apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every composable component is a data flow to maintain and a contract to renew.</p>
          </div>
          <div className="cmt-stack-grid">
            {stackCards.map((c) => (
              <article className="cmt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cmt-closing">Every engagement starts with a stack and integration audit. Across recent commercetools operations we have taken on, consolidation typically removes duplicate tools and fragile custom flows with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our commercetools growth process</h2>
            <p className="lead">Six steps. On commercetools the audit has to cover the frontend and integrations as well as marketing, because a rendering choice or a price sync can cap a whole channel's conversion rate.</p>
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
          <p className="cmt-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On commercetools the constraint is as often architecture as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section cmt-page">
        <div className="container">
          <div className="cmt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>commercetools services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most operations need two of these, not all eight.</p>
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
            <h2>Why choose us as your commercetools agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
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
            <h2>commercetools results &amp; case studies</h2>
            <p className="lead">Three commercetools engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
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
          <h2>Find out what your commercetools operation is costing you</h2>
          <p className="lead">Book a commercetools audit. We will review the engine, frontend, stack, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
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
