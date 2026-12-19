import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Spree Agency | Spree Commerce Development, SEO & Growth",
  description: "Spree agency for Spree Commerce stores: headless development, management, SEO, PPC and CRO, with honest advice on self-hosting, Rails talent and total cost.",
  alternates: { canonical: "https://dazzlecommerce.com/spree-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/spree-agency/",
    siteName: "Dazzle Commerce",
    title: "Spree Agency | Spree Commerce Development, SEO & Growth",
    description: "Spree agency for Spree Commerce stores: headless development, management, SEO, PPC and CRO, with honest advice on self-hosting, Rails talent and total cost.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spree Agency | Spree Commerce Development, SEO & Growth",
    description: "Spree agency for Spree Commerce stores: headless development, management, SEO, PPC and CRO, with honest advice on self-hosting, Rails talent and total cost.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Spree Commerce cost?",
    "a": "The core is open source under a BSD-3 licence, so there is no platform licence fee — but that is the smallest part of the bill. Hosting, implementation, Rails development, integrations and ongoing upgrades usually cost far more than a SaaS subscription would. There is no honest headline number for your case. What we can do is scope the total cost of ownership against the revenue the store has to carry, and tell you plainly if a hosted platform would serve you better."
  },
  {
    "q": "Is Spree right for a small team?",
    "a": "Only with eyes open. Spree rewards teams that can run, or retain, Ruby on Rails development: you own hosting, deploys, security patching and upgrades. If nobody on your side wants that responsibility, a hosted platform will usually be cheaper and calmer. If you need multi-store, marketplace or unusual pricing logic that hosted platforms fight against, Spree earns its keep."
  },
  {
    "q": "Spree or Shopify Plus or Adobe Commerce?",
    "a": "Usually the decision turns on control versus convenience. Spree gives you an open core, headless APIs and no transaction-fee model, in exchange for owning the engineering. Shopify Plus trades control for speed and simplicity; Adobe Commerce is the heavier enterprise option with a larger extension ecosystem. We recommend based on your catalog, markets and internal capability — not on which generates more billable development."
  },
  {
    "q": "How long does a Spree implementation take?",
    "a": "Weeks to months depending on scope — discovery, storefront build, catalog and pricing configuration, ERP and payment integrations, testing and training. Timelines compress when scope is disciplined and expand when every legacy process must be replicated. We scope in phases so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a Spree store another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: custom-code and extension inventory, version and upgrade position, hosting and deploy pipeline, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need a headless Spree storefront?",
    "a": "Spree is API-first, so some form of separate storefront is the normal shape — the question is how bespoke it should be. A proven storefront starter, properly optimised, serves most stores well. A fully custom frontend earns its cost when you have multiple frontends, an app, or a team that genuinely wants to run that stack. We assess it against your roadmap rather than selling it as a default."
  },
  {
    "q": "Can you migrate us to or from Spree?",
    "a": "Both directions, including major-version upgrades within Spree. Migrations are scoped as projects with URL mapping and redirects per store and language, catalog and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the code, the store, the data, the domain, the ad accounts and the email platform. That is the point of open source. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-code",
    "value": "BSD-3",
    "label": "Open-source licence"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "API-first",
    "label": "Headless storefronts"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+27%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "1.9s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Self-hosting scoped honestly — servers, deploys, security patching and Rails upgrades budgeted before you commit, not discovered after",
  "Storefront, admin and integrations built as one system, so the headless frontend never drifts from what the backend can actually do",
  "Reporting by store, vendor and margin, so multi-store and marketplace decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Free licence, real running cost",
    "body": "No platform fee, then surprise bills for hosting, Rails developers and upgrade work nobody budgeted."
  },
  {
    "icon": "fa-solid fa-user-slash",
    "title": "Rails talent is scarce",
    "body": "Fewer Spree and Ruby specialists than PHP or JavaScript platforms, so hiring and cover are harder."
  },
  {
    "icon": "fa-solid fa-code-branch",
    "title": "Custom code everywhere",
    "body": "Years of bespoke extensions that make every Spree upgrade a negotiation with the past."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Upgrades deferred",
    "body": "Major-version upgrades postponed because customisations were never documented or tested."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Headless drift",
    "body": "A fast frontend quietly diverging from promotions, pricing and stock rules in the backend."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "Multi-store sprawl",
    "body": "Stores, locales and currencies added faster than the team can merchandise or report on them."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Vendor operations by hand",
    "body": "Marketplace sellers onboarded, paid and moderated through spreadsheets instead of workflows."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow API responses",
    "body": "Uncached endpoints and heavy queries turning a headless build into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO as an afterthought",
    "body": "Headless routing, canonicals and structured data left to the frontend team to improvise."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment, tax and shipping rules that ignore how each market actually buys."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "ERP, warehouse and Spree inventory drifting apart, so overselling and cancellations follow."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by store or customer group."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Spree Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and channel management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Spree Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per channel and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Spree SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language and channel you sell in."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Spree PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Spree CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Spree Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by segment and market, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Spree Development",
    "href": "/ecommerce-development/",
    "body": "Theme and extension development, API integrations, upgrades and the performance work self-hosted commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Spree Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and category content, localized properly rather than translated at the last minute."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "items": [
      "Product, variant and pricing updates across stores and locales",
      "Taxonomies, properties and option types kept to a defined structure",
      "Merchandising — promotions, cross-sells and curated collections",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped linen",
    "items": [
      "Promotion, tax and shipping rules per store and country",
      "Vendor onboarding, commission and payout configuration",
      "Storefront content, pages and navigation in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "items": [
      "Order states, shipments and payment status monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "items": [
      "Sales by store, vendor, category and product with period comparison",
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
    "body": "Qualified sessions in each market and language you sell in, with category and editorial content rendered server-side so search engines see what shoppers see."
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
    "body": "More of that traffic buying, from research-led work on category pages, product pages, search and a checkout that shows local payment and delivery options early."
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
    "body": "Second and third orders won by store and customer group, without paying for the click again — which is what makes the self-hosting maths work."
  }
];

const buildItemsA = [
  "Spree implementation support — hosting, deployment pipeline and phased launch planning",
  "Headless storefront development with performance budgets and server-side rendering",
  "Multi-store, multi-currency and multi-language configuration",
  "Migrations from Magento, WooCommerce, Shopify and custom platforms",
  "Marketplace and B2B configuration — vendors, commissions, approvals and quotes"
];

const buildItemsB = [
  "API and system integrations — ERP, PIM, WMS, POS, CRM and payments",
  "Custom extensions where the core genuinely cannot do the job",
  "Performance optimization — caching, query tuning and Core Web Vitals",
  "Version upgrades, security patching, staging workflow and monitoring",
  "Admin customisation so merchandisers stop needing a developer for daily work"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and taxonomy structure per store",
      "Search and filtering that stays fast at catalog scale",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Variant, stock and delivery messaging from live API data",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across B2C, B2B and vendor price rules",
      "Cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, local payment options and delivery clarity per market",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per store, monitoring and documentation"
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
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus custom code, upgrade position and hosting. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per channel and market, so sequencing is argued on evidence."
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
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by channel and market, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add channels, markets or segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Spree",
    "fit": "Implementation support — hosting and architecture choice, storefront, catalog and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Open a marketplace",
    "fit": "Multi-vendor setup — seller onboarding, commissions, payouts, moderation and the reporting vendors actually need."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Spree SEO — server-side rendering, canonicals, structured data and category optimization in every store."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Spree CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by store and customer group."
  },
  {
    "goal": "Fix upgrades and custom code",
    "fit": "Technical clean-up — extension consolidation, staged version upgrades and performance work."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane, store and vendor running on one plan, one forecast and one owner."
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
  "On Spree these three are inseparable. Here they sit in one team, so the API fix and the campaign change happen in the same week.",
  "If Spree is the wrong fit for your team or hiring market, we will say so and recommend the simpler platform instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by channel and market — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Spree and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, code review and rollback. No upgrades applied live on a Friday afternoon.",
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
    "name": "Northgate Provisions",
    "sub": "Spree — multi-store food retail",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "challenge": "A second store launched by copying the first, with pricing, tax and content drifting between the two and no clean view of either.",
    "services": "Spree management, SEO and development.",
    "strategy": "Rebuild the store configuration properly — shared catalog, per-store pricing and content — and report by store and margin.",
    "execution": "Store and locale reconfiguration, canonical and hreflang fixes, feed reconciliation per store.",
    "result": "Organic revenue up 27% in six months, with both stores finally reporting from one definition of truth.",
    "metrics": [
      {
        "value": "+27%",
        "label": "Organic revenue"
      },
      {
        "value": "2",
        "label": "Stores unified"
      },
      {
        "value": "1.9s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Forge Industrial",
    "sub": "Spree — B2B wholesale",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "challenge": "Trade pricing maintained in spreadsheets, quotes handled by email, and a B2B setup nobody had finished configuring.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Configure customer-specific pricing, approvals and quote flows in Spree, and connect the ERP so prices stop drifting.",
    "execution": "Pricing-rule build, ERP integration, customer-group migration and approval workflow training.",
    "result": "Manual quote handling fell sharply and B2B repeat ordering moved online within one quarter.",
    "metrics": [
      {
        "value": "-38%",
        "label": "Manual quotes"
      },
      {
        "value": "+24%",
        "label": "B2B repeat rate"
      },
      {
        "value": "ERP",
        "label": "Prices synced"
      }
    ]
  },
  {
    "name": "Maison Verre",
    "sub": "Spree — fashion, upgrade rescue",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "Three major versions behind, bespoke extensions undocumented, and a headless storefront slow enough to hurt rankings.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate custom code, upgrade in stages on staging, then fix the product-page experience the speed work exposed.",
    "execution": "Extension audit and removal, staged upgrade programme, API caching and nine lifecycle flows by segment.",
    "result": "Mobile load time nearly halved, a sustainable upgrade cycle restored, repeat rate up within two quarters.",
    "metrics": [
      {
        "value": "-46%",
        "label": "Mobile load time"
      },
      {
        "value": "14",
        "label": "Extensions removed"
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
    <div className="spx-card-head">
      <span className="spx-tile spx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function SpreeAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero spx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Spree Agency</Pill>
              <h1>A Spree Agency for Headless Stores That Want Full Ownership</h1>
              <p className="lead">Management, marketing, development and creative for Spree Commerce — the open-source, API-first platform built on Ruby on Rails — for brands that want multi-store, multi-vendor or B2B flexibility without a licence fee, run by a team that owns the trading as well as the code.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row spx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spree audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="spx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="Warehouse aisle with tall racking, stacked boxes and a forklift"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="spx-hero-stats">
                {heroStats.map((s) => (
                  <div className="spx-hero-stat" key={s.label}>
                    <span className="spx-hero-stat-icon">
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
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Spree challenges we solve</h2>
            <p className="lead">Spree gives you an unusually open core — taxonomies, promotions, multi-store and vendor tooling you can reshape in code. That freedom is the point, and also the risk: most Spree problems are architecture decisions nobody revisited.</p>
          </div>
          <div className="spx-prob-grid">
            {problems.map((p) => (
              <article className="spx-prob-card" key={p.title}>
                <span className="spx-tile spx-tile-orange spx-tile-lg">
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
      <section className="section section-soft spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Spree services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Spree specifically.</p>
          </div>
          <div className="spx-services-grid">
            {services.map((s) => (
              <article className="spx-service-card" key={s.num}>
                <p className="spx-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="spx-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Spree audit</Link> covers all eight plus custom code, upgrade position and hosting.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Spree store management</h2>
            <p className="lead">Everything that has to happen every week, in every channel and market, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="spx-ops-grid">
            {opsCards.map((c) => (
              <article className="spx-ops-card" key={c.title}>
                <Image
                  className="spx-card-img"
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
          <p className="spx-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Spree stores, vendors and headless storefronts actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Spree marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Spree the first lane has a head start many brands waste: a headless storefront that can publish content as fast as marketing can write it — if SEO is engineered in, not bolted on.</p>
          </div>
          <div className="spx-lanes-grid">
            {lanes.map((lane) => (
              <article className="spx-lane-card" key={lane.title}>
                <Image
                  className="spx-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="spx-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="spx-lane-label-item">
                      <h4 className="spx-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right spx-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down spx-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="spx-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Spree development &amp; technology</h2>
            <p className="lead">Spree is open source under a permissive licence, so the work is Rails development, APIs and upgrades rather than fighting a closed platform — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="spx-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="spx-build-intro">Ten areas we work in on Spree. The custom-code inventory and upgrade position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="spx-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="spx-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section spx-page spx-navy">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Spree CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a headless store it can leak in the frontend, the API or both. We measure which step and which store leaks most before changing anything.</p>
          </div>
          <div className="spx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="spx-journey-item">
                <h4 className="spx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right spx-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="spx-conv-grid">
            {conversionCards.map((c) => (
              <article className="spx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list spx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="spx-closing spx-closing-navy">
            Spree promotions and checkout are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Spree apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every extension is code to update and a contract to renew.</p>
          </div>
          <div className="spx-stack-grid">
            {stackCards.map((c) => (
              <article className="spx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spx-closing">Every engagement starts with an extension and integration audit. Across recent Spree stores we have taken on, consolidation typically removes bespoke code that duplicates what the core now does natively.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Spree growth process</h2>
            <p className="lead">Six steps. On Spree the audit has to cover custom code, upgrade position and hosting as well as marketing, because a slow endpoint or a fragile extension can cap a whole store's conversion rate.</p>
          </div>
          <div className="spx-steps-grid">
            {steps.map((s) => (
              <article className="spx-step-card" key={s.num}>
                <p className="spx-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="spx-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Spree the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Spree services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="spx-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`spx-compare-row${i % 2 === 1 ? " spx-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Spree agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="spx-why-grid">
            {whyUs.map((w, i) => (
              <article className="spx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Spree results &amp; case studies</h2>
            <p className="lead">Three Spree engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="spx-case-grid">
            {cases.map((c) => (
              <article className="spx-case-card" key={c.name}>
                <Image
                  className="spx-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="spx-case-sub">{c.sub}</p>
                <div>
                  <p className="spx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="spx-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="spx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="spx-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="spx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="spx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="spx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row spx-case-btns">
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
      <section className="section spx-page">
        <div className="container">
          <div className="spx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Spree FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Spree conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section spx-page final-cta-blue spx-cta">
        <div className="container">
          <h2>Find out what your Spree store is costing you</h2>
          <p className="lead">Book a Spree audit. We will review the store, custom code, upgrade position, hosting, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row spx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spree audit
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
