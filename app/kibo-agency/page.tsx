import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kibo Agency | Kibo Commerce & Order Management Growth",
  description: "Kibo agency for composable B2B and B2C commerce: management, SEO, PPC, CRO, OMS optimisation and retention, with honest advice on licensing and fit.",
  alternates: { canonical: "https://dazzlecommerce.com/kibo-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kibo-agency/",
    siteName: "Dazzle Commerce",
    title: "Kibo Agency | Kibo Commerce & Order Management Growth",
    description: "Kibo agency for composable B2B and B2C commerce: management, SEO, PPC, CRO, OMS optimisation and retention, with honest advice on licensing and fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kibo Agency | Kibo Commerce & Order Management Growth",
    description: "Kibo agency for composable B2B and B2C commerce: management, SEO, PPC, CRO, OMS optimisation and retention, with honest advice on licensing and fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Kibo cost?",
    "a": "Kibo uses modular licensing by product and capability, with usage-based elements — pricing is negotiated, not published, and we will not invent a headline number. Implementation, headless front-end work, integrations and ongoing configuration usually rival the licence. We scope total cost against the revenue and margin the operation has to carry, and tell you plainly if a simpler platform would serve you better."
  },
  {
    "q": "Do we have to buy both commerce and OMS?",
    "a": "No. Many Kibo customers start with one and add modules as needs grow, and that phased approach is usually the right one. The honest caveat: every module is a contract and a configuration surface, so buy against a dated use case, not a roadmap slide. We help sequence modules so licences start when value does."
  },
  {
    "q": "Kibo or Shopify Plus or Adobe Commerce?",
    "a": "Usually the decision turns on operational complexity. Shopify Plus trades control for speed and suits most B2C brands. Adobe Commerce is the heavier enterprise option. Kibo's case is strongest where B2B and B2C, complex fulfilment, subscriptions or dropship must run as one operation. We recommend based on your catalog, fulfilment network and team — not on billable development."
  },
  {
    "q": "How long does a Kibo implementation take?",
    "a": "Packaged capabilities like cart and checkout can launch relatively quickly; full commerce-plus-OMS programmes run in phases over months. Timelines expand when every legacy process must be replicated. We scope progressive modernisation — replace pieces in order of value — rather than a risky big-bang migration."
  },
  {
    "q": "Can you take over a Kibo operation another partner built?",
    "a": "Yes. Onboarding starts with a documented audit: module and licence inventory, OMS routing rules, account and pricing configuration, integrations, inventory accuracy, performance and tracking reconciliation. You keep that document whether or not we continue together."
  },
  {
    "q": "Do we need a headless Kibo storefront?",
    "a": "Kibo is headless by architecture, so you will run a front end of some kind — the question is how custom it should be. A disciplined, performance-budgeted storefront serves most operations; bespoke builds earn their cost with multiple frontends or an app. We assess against your roadmap and team, because headless freedom without release discipline becomes slow pages."
  },
  {
    "q": "Can you migrate us to or from Kibo?",
    "a": "Both directions, phased where possible. Migrations are scoped with URL mapping and redirects, catalog and account-pricing checks, customer and order history, OMS rules rebuilt and documented, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the data, the domain, the ad accounts and the email platform, subject to any Kibo contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "OMS",
    "label": "Unified with commerce"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "API",
    "label": "Composable, MACH-style"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+24%",
    "label": "B2B repeat revenue"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "-18%",
    "label": "Split shipments"
  }
];

const heroChecks = [
  "Commerce and OMS configured as one operation — pricing, promotions and checkout connected to live inventory and routing rules",
  "Modular licensing scoped honestly: buy the capabilities you will use this year, not the whole catalogue on day one",
  "Reporting by channel, account and fulfilment node, so margin decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Modules licensed, never used",
    "body": "Subscriptions, dropship or B2B capabilities paid for at signature and still unconfigured two renewals later."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "OMS rules nobody understands",
    "body": "Routing and sourcing logic built during implementation, undocumented, and feared by everyone since."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Inventory that lies",
    "body": "Storefront promising stock the warehouse cannot pick, so cancellations and split shipments eat the margin."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "B2B pricing in spreadsheets",
    "body": "Account-specific pricing, quotes and approvals maintained outside the platform bought to handle them."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Headless front end, slow pages",
    "body": "A custom storefront with no performance budget, hurting rankings and conversion on every device."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Promotions colliding",
    "body": "Layered promotions, account pricing and coupons interacting in ways nobody tested before peak."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "AI search switched on, untuned",
    "body": "Search and merchandising automation live, but relevance, synonyms and zero-result queries unreviewed."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in migration",
    "body": "URL structure, canonicals and faceted navigation mishandled moving from a legacy platform."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment, purchase-order and delivery options that ignore how each segment actually buys."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by account or segment."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Returns as an afterthought",
    "body": "Reverse logistics handled by email while the returns module sits unconfigured."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "An implementation partner, a marketing freelancer and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kibo Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, account and order-management operations on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Kibo Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per segment."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kibo SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization across B2C storefronts and B2B catalogs."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Kibo PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off feeds reconciled with live inventory."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Kibo CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart, checkout and quote-flow optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Kibo Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing by account and segment, including subscription and replenishment programmes."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Kibo Development",
    "href": "/ecommerce-development/",
    "body": "Headless front-end work, API integrations and the configuration discipline composable commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Kibo Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and account-portal content, written for buyers rather than translated from brochures."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "items": [
      "Product, variant and account-catalog updates across channels",
      "Categories, attributes and search facets kept to a defined taxonomy",
      "Merchandising — recommendations, cross-sells and AI-search tuning",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/ecommerce-creative-content-buying-guides.webp",
    "alt": "Desktop monitor showing mobile content layouts in a bright office",
    "items": [
      "Pricing, promotion and approval configuration per account segment",
      "OMS sourcing, routing and fulfilment-node rules reviewed",
      "Storefront, portal and navigation updates in each market"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-development-luxury-comforts-desktop.webp",
    "alt": "Desktop monitor showing a furniture store product page with fabric options",
    "items": [
      "Order states, split shipments and payment status monitored",
      "Pickup, carrier and delivery-promise configuration",
      "Returns, exchanges and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Laptop showing search results for a gardening guide on a wooden desk",
    "items": [
      "Sales by channel, account, category and node with period comparison",
      "Conversion, AOV, repeat rate and fulfilment cost per order",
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
    "img": "/images/ecommerce-development-hero.webp",
    "alt": "Laptop showing code on screen in a dim workspace",
    "body": "Qualified sessions in each market and segment you sell in, with category content written for that audience rather than copied from the B2C store."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "body": "More of that traffic buying, helped by live inventory, honest delivery promises and a checkout that shows local options early."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "body": "Second and third orders — and subscription renewals — won without paying for the click again, which is what makes the platform maths work."
  }
];

const buildItemsA = [
  "Kibo implementation support — module selection, phased rollout and honest scope control",
  "Headless storefront development with performance budgets",
  "B2B configuration — account hierarchies, negotiated pricing, quotes and approvals",
  "Migrations from legacy commerce and OMS platforms, phased to avoid big-bang risk",
  "Subscriptions and dropship setup where the model genuinely fits"
];

const buildItemsB = [
  "OMS sourcing, routing and inventory-promising configuration",
  "API and system integrations — ERP, PIM, WMS, POS, CRM and payments",
  "AI search and merchandising tuning with relevance governance",
  "Performance optimization against Core Web Vitals and real device data",
  "Release management, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure per segment",
      "AI search relevance, synonyms and zero-result handling",
      "Category layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Account pricing, stock and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across promotions and account rules",
      "Reorder and quick-order flows for B2B buyers"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout, purchase-order and quote flows per segment",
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
    "body": "Store, OMS, inventory accuracy, SEO, paid media, CRO and retention, plus licence scope and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue and margin impact, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with configuration and releases tested before they touch live orders."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion, AOV, repeat rate and fulfilment cost, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add modules, channels or segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Kibo",
    "fit": "Implementation support — module scope, storefront, catalog, OMS and integration setup, launch checklist and monitoring."
  },
  {
    "goal": "Unify B2B and B2C",
    "fit": "Account, pricing and portal configuration on one platform, with segment-level reporting from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Kibo SEO — technical foundation, faceted-navigation control, category and product optimization."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Kibo CRO — research, prioritised hypotheses and testing across category, product, cart, quote and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email, retention and subscriptions — lifecycle flows by account and segment."
  },
  {
    "goal": "Fix fulfilment cost",
    "fit": "OMS clean-up — sourcing and routing rules, inventory accuracy and split-shipment reduction."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane, channel and segment running on one plan, one forecast and one owner."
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
  "On Kibo these three are inseparable. Here they sit in one team, so the routing fix and the campaign change happen in the same week.",
  "If Kibo is heavier than your operation needs, we will say so and recommend the simpler platform instead of selling the bigger programme.",
  "We report contribution after ad spend, COGS and fulfilment cost — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Kibo and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, code review and rollback. No routing-rule changes applied live on a Friday afternoon.",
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
    "name": "Meridian Industrial",
    "sub": "Kibo — B2B distribution",
    "img": "/images/adobe-commerce-hero.webp",
    "alt": "Grand retail hall with market stalls and shoppers under a high ceiling",
    "challenge": "Account pricing in spreadsheets, quotes by email, and a B2B module nobody had configured since implementation.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Configure account hierarchies, negotiated pricing and quote approvals properly, and connect the ERP so prices stop drifting.",
    "execution": "B2B suite configuration, ERP price integration, account migration and approval-workflow training.",
    "result": "Manual quote handling fell sharply and B2B repeat revenue rose 24% within two quarters.",
    "metrics": [
      {
        "value": "+24%",
        "label": "B2B repeat revenue"
      },
      {
        "value": "-38%",
        "label": "Manual quotes"
      },
      {
        "value": "ERP",
        "label": "Prices synced"
      }
    ]
  },
  {
    "name": "Atlas Retail Group",
    "sub": "Kibo — omnichannel retail, OMS",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "challenge": "Split shipments and store-pickup promises the inventory data could not support, eroding margin every peak.",
    "services": "OMS optimisation, CRO and development.",
    "strategy": "Document and rebuild sourcing rules, fix inventory accuracy at the nodes that mattered, and show honest pickup promises.",
    "execution": "Routing-rule rebuild, node-level inventory fixes and honest pickup promises tested before peak.",
    "result": "Split shipments down 18% and pickup conversion up as promises became believable.",
    "metrics": [
      {
        "value": "-18%",
        "label": "Split shipments"
      },
      {
        "value": "+15%",
        "label": "Pickup conversion"
      },
      {
        "value": "-9%",
        "label": "Cost per order"
      }
    ]
  },
  {
    "name": "Solace Living",
    "sub": "Kibo — homeware, subscriptions",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped linen",
    "challenge": "A subscription module licensed for a year, never launched, while repeat purchase depended on discount emails.",
    "services": "Subscriptions, retention and email.",
    "strategy": "Launch replenishment subscriptions on the right SKUs only, with pause, swap and reminder flows tested before rollout.",
    "execution": "Subscription launch on selected SKUs with pause, swap and reminder flows tested before rollout.",
    "result": "Subscription revenue became a stable base and discount-led repeat emails were cut back.",
    "metrics": [
      {
        "value": "11%",
        "label": "Revenue on subscription"
      },
      {
        "value": "+21%",
        "label": "Repeat rate"
      },
      {
        "value": "-30%",
        "label": "Discount emails"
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
    <div className="kib-card-head">
      <span className="kib-tile kib-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function KiboAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kib-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kibo Agency</Pill>
              <h1>A Kibo Agency for Retailers Whose Store and Warehouse Finally Have to Agree</h1>
              <p className="lead">Management, marketing, development and creative for Kibo Commerce — the composable, API-first platform that unifies B2B and B2C commerce with order management, subscriptions and dropship. We run the trading and the technology together, so the promise your storefront makes is one your fulfilment operation can keep.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kib-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kibo audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kib-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-web-design-category-template.webp"
                  alt="Laptop showing an online store category page with product cards"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kib-hero-stats">
                {heroStats.map((s) => (
                  <div className="kib-hero-stat" key={s.label}>
                    <span className="kib-hero-stat-icon">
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
      <section className="section kib-page">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kibo challenges we solve</h2>
            <p className="lead">Kibo's pitch is one platform for the system that sells and the system that ships. When that works, it is powerful. When modules, routing rules and account pricing are configured by committee, you get enterprise complexity with mid-market results.</p>
          </div>
          <div className="kib-prob-grid">
            {problems.map((p) => (
              <article className="kib-prob-card" key={p.title}>
                <span className="kib-tile kib-tile-orange kib-tile-lg">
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
      <section className="section section-soft kib-page">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kibo services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Kibo specifically.</p>
          </div>
          <div className="kib-services-grid">
            {services.map((s) => (
              <article className="kib-service-card" key={s.num}>
                <p className="kib-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="kib-closing">Not sure where the money is leaking? A <Link href="/contact/">Kibo audit</Link> covers all eight plus OMS configuration and inventory accuracy. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft kib-page">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Kibo store management</h2>
            <p className="lead">Everything that has to happen every week, in every channel and account segment, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="kib-ops-grid">
            {opsCards.map((c) => (
              <article className="kib-ops-card" key={c.title}>
                <Image
                  className="kib-card-img"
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
          <p className="kib-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to unified commerce and order-management operations.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section kib-page">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Kibo marketing & growth</h2>
            <p className="lead">Three lanes, three outcomes. On Kibo the conversion lane has an operational edge most brands waste: live inventory, pickup options and delivery promises shoppers can trust.</p>
          </div>
          <div className="kib-lanes-grid">
            {lanes.map((lane) => (
              <article className="kib-lane-card" key={lane.title}>
                <Image
                  className="kib-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="kib-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="kib-lane-label-item">
                      <h4 className="kib-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right kib-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down kib-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="kib-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft kib-page">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Kibo development & technology</h2>
            <p className="lead">Kibo is composable and headless, so architecture and configuration decisions are real decisions. We plan them around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="kib-build-img"
            src="/images/case-studies-lumen-atelier.webp"
            alt="Rail of neutral-toned garments in a bright clothing studio"
            width={1920}
            height={960}
          />
          <p className="kib-build-intro">Ten areas we work in on Kibo. OMS configuration and inventory accuracy are where most engagements start, because they are usually where margin quietly leaks.</p>
          <div className="kib-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="kib-closing">The full engineering process, stack and QA approach sits on our <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section kib-page kib-navy">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Kibo CRO & customer experience</h2>
            <p className="lead">Every step leaks, and in B2B it leaks through quotes, approvals and account pricing as well as pages. We measure which step loses the most before changing anything.</p>
          </div>
          <div className="kib-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kib-journey-item">
                <h4 className="kib-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right kib-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kib-conv-grid">
            {conversionCards.map((c) => (
              <article className="kib-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kib-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kib-closing kib-closing-navy">Kibo checkout, promotions and OMS promising are configurable enough to help or to hurt. We change them against evidence, using the method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section kib-page">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Kibo apps & integrations</h2>
            <p className="lead">We are vendor-neutral. Kibo integrates with best-of-breed CMS, ERP and CRM, so the question is which system owns which job — duplication is where cost creeps in.</p>
          </div>
          <div className="kib-stack-grid">
            {stackCards.map((c) => (
              <article className="kib-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kib-closing">Every engagement starts with a module and integration audit. Across recent Kibo operations we have taken on, consolidating duplicated tools and documenting routing rules removes cost with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft kib-page">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kibo growth process</h2>
            <p className="lead">Six steps. On Kibo the audit has to cover OMS rules, inventory accuracy and account configuration as well as marketing, because a routing rule can cap margin as surely as a bad ad.</p>
          </div>
          <div className="kib-steps-grid">
            {steps.map((s) => (
              <article className="kib-step-card" key={s.num}>
                <p className="kib-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="kib-closing">The audit covers store, OMS, SEO, paid media, CRO, retention and technology together. On Kibo the constraint is as often routing logic as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section kib-page">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Kibo services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most Kibo clients need two of these, not all eight.</p>
          </div>
          <div className="kib-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`kib-compare-row${i % 2 === 1 ? " kib-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft kib-page">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Kibo agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="kib-why-grid">
            {whyUs.map((w, i) => (
              <article className="kib-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section kib-page">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kibo results & case studies</h2>
            <p className="lead">Three Kibo engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="kib-case-grid">
            {cases.map((c) => (
              <article className="kib-case-card" key={c.name}>
                <Image
                  className="kib-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="kib-case-sub">{c.sub}</p>
                <div>
                  <p className="kib-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kib-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kib-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kib-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="kib-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kib-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kib-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kib-case-btns">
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
      <section className="section kib-page">
        <div className="container">
          <div className="kib-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kibo FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Kibo conversations. More on <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section kib-page final-cta-blue kib-cta">
        <div className="container">
          <h2>Find out what your Kibo operation is costing you</h2>
          <p className="lead">Book a Kibo audit. We will review the store, OMS configuration, inventory accuracy, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kib-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Kibo audit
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
