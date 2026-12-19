import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Oracle Commerce Agency | CX Commerce Management & Growth",
  description: "Oracle Commerce agency for Oracle CX Commerce: management, SEO, PPC, CRO and retention, with honest advice on subscription licensing and ATG legacy migration.",
  alternates: { canonical: "https://dazzlecommerce.com/oracle-commerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/oracle-commerce-agency/",
    siteName: "Dazzle Commerce",
    title: "Oracle Commerce Agency | CX Commerce Management & Growth",
    description: "Oracle Commerce agency for Oracle CX Commerce: management, SEO, PPC, CRO and retention, with honest advice on subscription licensing and ATG legacy migration.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oracle Commerce Agency | CX Commerce Management & Growth",
    description: "Oracle Commerce agency for Oracle CX Commerce: management, SEO, PPC, CRO and retention, with honest advice on subscription licensing and ATG legacy migration.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Oracle Commerce cost?",
    "a": "Oracle CX Commerce is sold as an enterprise subscription, generally quoted rather than published — historically structured around measures such as page views or revenue, with terms set in your Oracle agreement. Implementation, integration, extensions and partner support usually cost more than the subscription itself. There is no honest headline number without your volumes and contract. We review what you actually use against what you pay for, before renewal, and scope total cost against the revenue the operation has to carry."
  },
  {
    "q": "Oracle CX Commerce or the legacy ATG platform?",
    "a": "CX Commerce is the SaaS successor: Oracle runs the infrastructure and pushes updates, and extensibility happens through APIs and storefront extensions. The ATG-era on-premise platform gives more control at the price of owning upgrades, hosting and scarce Java skills. Most estates should be planning the move — or an honest exit to another platform — rather than deferring it. We assess both paths on cost and risk."
  },
  {
    "q": "Oracle Commerce or Adobe Commerce or Salesforce Commerce Cloud?",
    "a": "All three are enterprise options with different centres of gravity. Adobe Commerce is the open, extension-rich option; Salesforce Commerce Cloud suits businesses already deep in Salesforce; Oracle Commerce suits B2B and B2C operations already invested in Oracle CX, ERP or CPQ. Partner pool and total contract cost often decide it. We recommend based on your estate and capability, not vendor preference."
  },
  {
    "q": "How long does an Oracle Commerce implementation take?",
    "a": "Months, typically — discovery, subscription and environment setup, catalog and pricing configuration, B2B account setup, ERP and payment integrations, testing and training. Timelines expand when every legacy ATG process must be replicated. We scope in phases so trading starts on a solid core."
  },
  {
    "q": "Can you take over an Oracle Commerce estate another partner built?",
    "a": "Yes. Onboarding starts with a documented audit: subscription position, extension inventory, catalog and pricing configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need a headless Oracle Commerce storefront?",
    "a": "Usually not at first. The standard storefront, properly built and optimised, serves most operations well. Headless earns its cost when you have multiple frontends, an app, or a team that genuinely wants a separate frontend stack. We assess it against your roadmap rather than selling it as a default."
  },
  {
    "q": "Can you migrate us to or from Oracle Commerce?",
    "a": "Both directions, including ATG-era estates. Migrations are scoped as projects with URL mapping and redirects per language, catalog and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the data, the domain, the ad accounts and the email platform, subject to your Oracle subscription agreement. Exit terms deserve reading before signature, not after. We work under our own logins, and if we part ways our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-building",
    "value": "B2B+B2C",
    "label": "One commerce platform"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "API",
    "label": "First, extensible SaaS"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+24%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.6s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Subscription scoped honestly — Oracle CX Commerce licensing, implementation and partner support weighed against actual trading needs before renewal, not after",
  "Catalog, pricing, promotions and accounts configured as one operation across B2B and B2C, not two stores sharing a contract",
  "Reporting by account, channel and margin, so enterprise decisions rest on numbers rather than vendor enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Subscription cost, unclear return",
    "body": "An enterprise subscription renewed before anyone checked which capabilities, page volumes or accounts it actually covers."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Thin partner ecosystem",
    "body": "Fewer implementation partners and extensions than rival platforms, so queues and rates reflect scarcity."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Legacy ATG estate",
    "body": "On-premise Oracle Commerce customisations nobody fully documents, making every upgrade or migration feel risky."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "B2B complexity in spreadsheets",
    "body": "Contract pricing, approvals and quotes maintained outside the platform bought to handle them."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Storefront content gone stale",
    "body": "Pages built at launch and never touched, while campaigns point at generic category pages."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow storefront",
    "body": "Heavy widgets, unoptimised media and integration overhead turning an enterprise platform into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in migration",
    "body": "URL structure, canonicals and language versions mishandled moving from ATG or another platform."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment, account and approval flows that ignore how each market and buyer type actually buys."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by account or segment."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "ERP, warehouse and storefront inventory drifting apart, so overselling and cancellations follow."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A systems integrator, a marketing freelancer and an internal team each owning a slice and nobody owning the outcome."
  },
  {
    "icon": "fa-solid fa-lock",
    "title": "Vendor lock-in anxiety",
    "body": "Roadmap, pricing and exit terms that make the business feel trapped rather than served."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Oracle Commerce Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day storefront, catalog, merchandising and account management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Oracle Commerce Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and account-based programmes, planned per market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Oracle Commerce SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language and market you sell in."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Oracle Commerce PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Oracle Commerce CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization for B2B and B2C buyers, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Oracle Commerce Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by account and segment, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Oracle Commerce Development",
    "href": "/ecommerce-development/",
    "body": "Storefront extensions, API integrations, widgets and the release discipline enterprise SaaS demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Oracle Commerce Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and account content, localized properly rather than translated at the last minute."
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
      "Product, variant and pricing updates across catalogs",
      "Categories, attributes and assortments kept to a defined taxonomy",
      "Merchandising — cross-sells, accessories and account ranges",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped linen",
    "items": [
      "Pricing, promotions and contract configuration per account",
      "B2B approvals, budgets and quote configuration",
      "Pages, navigation and content in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "Laptop showing an online store category page with product cards",
    "items": [
      "Order states, documents and payment status monitored",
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
      "Sales by account, channel, category and product with period comparison",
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
    "body": "Qualified sessions in each market and account segment, with category content written for that audience rather than translated as an afterthought."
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
    "body": "More of that traffic buying, from research-led work on category pages, product pages, search and a checkout that shows account pricing and delivery early."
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
    "body": "Second and third orders won by account and segment, without paying for the click again — which is what makes the subscription maths work."
  }
];

const buildItemsA = [
  "Oracle CX Commerce implementation support — subscription, environments and phased launch planning",
  "Storefront theming and widget development with performance budgets",
  "Multi-language, multi-currency and multi-catalog configuration",
  "Migrations from ATG-era Oracle Commerce, Magento, Salesforce and custom platforms",
  "Headless storefront options assessed honestly against your team and roadmap"
];

const buildItemsB = [
  "B2B configuration — contract pricing, approvals, budgets and quote flows",
  "API and system integrations — ERP, CPQ, CRM, WMS and payments",
  "Custom extensions where standard capability genuinely cannot do the job",
  "Performance optimization against Core Web Vitals and real device data",
  "Release management, preview workflow, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure per language",
      "Search and filtering that stays fast",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Variant, stock, contract-price and delivery messaging",
      "Trust elements — reviews, guarantees, returns promise"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across B2C and B2B price rules",
      "Accessories and cross-sells that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, payment options and approval clarity per segment",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout per catalog, monitoring and documentation"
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
      "CRM and CX suite",
      "ERP and CPQ",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Storefront, catalog, SEO, paid media, CRO and retention, plus subscription position, extension inventory and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per segment, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with changes going through preview environments before they touch live trading."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by segment, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add markets, catalogs or B2B segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Oracle Commerce",
    "fit": "Implementation support — subscription and environment setup, storefront and catalog configuration, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Modernise a legacy ATG estate",
    "fit": "Migration programme — customisation inventory, data and URL mapping, phased move to CX Commerce or an honest alternative."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Oracle Commerce SEO — technical foundation, language versions, category and product optimization in every market."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Oracle Commerce CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by account and customer group."
  },
  {
    "goal": "Cut subscription and extension waste",
    "fit": "Technical clean-up — contract review, extension consolidation and performance work in preview first."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane and segment running on one plan, one forecast and one owner."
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
  "On Oracle Commerce these three are inseparable. Here they sit in one team, so the pricing fix and the campaign change happen in the same week.",
  "If Oracle Commerce is the wrong fit for your scale or partner pool, we will say so and recommend the simpler platform instead of defending the contract.",
  "We report contribution after ad spend and COGS, by account and channel — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Oracle Commerce and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Preview environments, version control, code review and rollback. No changes applied live on a Friday afternoon.",
  "You own the data and the accounts, subject to your Oracle contract. Reporting shows what we did, what it cost and what moved — including failures."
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
    "name": "Aldermere Living",
    "sub": "Oracle Commerce — furniture, B2B and B2C",
    "img": "/images/aus-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "challenge": "Trade and consumer catalogs had diverged, contract pricing lived in spreadsheets, and the subscription renewal was approaching unexamined.",
    "services": "Oracle Commerce management, B2B configuration and SEO.",
    "strategy": "Unify catalog governance, configure contract pricing properly, and audit the subscription before renewal rather than after.",
    "execution": "Catalog rebuild, account pricing configuration, category content rewrite and contract review.",
    "result": "Organic revenue up 24% in seven months, with trade ordering moving online and renewal terms renegotiated from evidence.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Organic revenue"
      },
      {
        "value": "+31%",
        "label": "Trade online orders"
      },
      {
        "value": "2.6s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Kestrel Industrial",
    "sub": "Oracle Commerce — B2B supplies, legacy migration",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "challenge": "An ATG-era estate with undocumented customisations, quotes handled by email, and upgrades deferred for years.",
    "services": "Migration planning, integrations and management.",
    "strategy": "Inventory every customisation, keep what earns its keep, and phase the move so trading never stops.",
    "execution": "Customisation audit, data and URL mapping, phased migration and approval workflow training.",
    "result": "Migration completed without a rankings collapse, manual quote handling down sharply within one quarter.",
    "metrics": [
      {
        "value": "-39%",
        "label": "Manual quotes"
      },
      {
        "value": "0",
        "label": "Rankings lost"
      },
      {
        "value": "+22%",
        "label": "B2B repeat rate"
      }
    ]
  },
  {
    "name": "Atelier Marchand",
    "sub": "Oracle Commerce — fashion, extension clean-up",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "challenge": "Overlapping extensions, a slow storefront, and lifecycle marketing that ignored the account data the platform already held.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate extensions, fix performance, then build lifecycle flows on real segment data.",
    "execution": "Extension audit and removal, performance budget, product-page redesign and nine lifecycle flows.",
    "result": "Mobile load time cut, complaint-free release cycle restored, repeat rate up within two quarters.",
    "metrics": [
      {
        "value": "-44%",
        "label": "Mobile load time"
      },
      {
        "value": "14",
        "label": "Extensions removed"
      },
      {
        "value": "+20%",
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
    <div className="orc-card-head">
      <span className="orc-tile orc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function OracleCommerceAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero orc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Oracle Commerce Agency</Pill>
              <h1>An Oracle Commerce Agency for Enterprises Running B2B and B2C on One Platform</h1>
              <p className="lead">Management, marketing, development and creative for Oracle Commerce — Oracle CX Commerce, the SaaS successor to the ATG-era platform, sitting inside the wider Oracle CX suite. We run the trading as well as the technology, so an enterprise contract produces enterprise results.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row orc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Oracle Commerce audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="orc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/adobe-commerce-hero.webp"
                  alt="Interior of a large modern department store with merchandise displays"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="orc-hero-stats">
                {heroStats.map((s) => (
                  <div className="orc-hero-stat" key={s.label}>
                    <span className="orc-hero-stat-icon">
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
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Oracle Commerce challenges we solve</h2>
            <p className="lead">Oracle Commerce carries ATG heritage and an enterprise sales motion. The platform can run complex B2B and B2C operations — and the contract, partner pool and legacy estate around it can just as easily become the constraint.</p>
          </div>
          <div className="orc-prob-grid">
            {problems.map((p) => (
              <article className="orc-prob-card" key={p.title}>
                <span className="orc-tile orc-tile-orange orc-tile-lg">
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
      <section className="section section-soft orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Oracle Commerce services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Oracle Commerce specifically.</p>
          </div>
          <div className="orc-services-grid">
            {services.map((s) => (
              <article className="orc-service-card" key={s.num}>
                <p className="orc-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="orc-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Oracle Commerce audit</Link> covers all eight plus the subscription and extension inventory. Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Oracle Commerce store management</h2>
            <p className="lead">Everything that has to happen every week, across B2B and B2C, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="orc-ops-grid">
            {opsCards.map((c) => (
              <article className="orc-ops-card" key={c.title}>
                <Image
                  className="orc-card-img"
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
          <p className="orc-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Oracle Commerce catalogs, accounts and B2B operations actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Oracle Commerce marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Oracle Commerce the first lane has a head start many enterprises waste: deep catalogs and account data that make category content and account-based campaigns convert harder.</p>
          </div>
          <div className="orc-lanes-grid">
            {lanes.map((lane) => (
              <article className="orc-lane-card" key={lane.title}>
                <Image
                  className="orc-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="orc-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="orc-lane-label-item">
                      <h4 className="orc-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right orc-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down orc-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="orc-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Oracle Commerce development &amp; technology</h2>
            <p className="lead">Oracle CX Commerce is API-first SaaS, so the work is storefront extensions, integrations and configuration discipline rather than server ownership — planned around the operation the business has to run.</p>
          </div>
          <Image
            className="orc-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="orc-build-intro">Ten areas we work in on Oracle Commerce. The subscription position and extension inventory are where most engagements start, because they are usually where cost quietly accumulates.</p>
          <div className="orc-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="orc-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section orc-page orc-navy">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Oracle Commerce CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a B2B and B2C operation it leaks for two buyer types at once. We measure which step and which segment leaks most before changing anything.</p>
          </div>
          <div className="orc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="orc-journey-item">
                <h4 className="orc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right orc-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="orc-conv-grid">
            {conversionCards.map((c) => (
              <article className="orc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list orc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="orc-closing orc-closing-navy">
            Oracle Commerce pricing, promotions and approval flows are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Oracle Commerce apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every extension is code to maintain and a contract to renew.</p>
          </div>
          <div className="orc-stack-grid">
            {stackCards.map((c) => (
              <article className="orc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="orc-closing">Every engagement starts with a subscription, extension and integration audit. Across recent Oracle Commerce estates we have taken on, consolidation typically removes duplicate extensions and unused contract capacity with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Oracle Commerce growth process</h2>
            <p className="lead">Six steps. On Oracle Commerce the audit has to cover subscription, extensions and integrations as well as marketing, because an approval rule or a slow widget can cap a whole segment's conversion rate.</p>
          </div>
          <div className="orc-steps-grid">
            {steps.map((s) => (
              <article className="orc-step-card" key={s.num}>
                <p className="orc-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="orc-closing">The audit covers storefront, SEO, paid media, CRO, retention and technology together. On Oracle Commerce the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Oracle Commerce services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most enterprises need two of these, not all eight.</p>
          </div>
          <div className="orc-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`orc-compare-row${i % 2 === 1 ? " orc-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Oracle Commerce agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="orc-why-grid">
            {whyUs.map((w, i) => (
              <article className="orc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Oracle Commerce results &amp; case studies</h2>
            <p className="lead">Three Oracle Commerce engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="orc-case-grid">
            {cases.map((c) => (
              <article className="orc-case-card" key={c.name}>
                <Image
                  className="orc-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="orc-case-sub">{c.sub}</p>
                <div>
                  <p className="orc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="orc-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="orc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="orc-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="orc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="orc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="orc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row orc-case-btns">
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
      <section className="section orc-page">
        <div className="container">
          <div className="orc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Oracle Commerce FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Oracle Commerce conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section orc-page final-cta-blue orc-cta">
        <div className="container">
          <h2>Find out what your Oracle Commerce estate is costing you</h2>
          <p className="lead">Book an Oracle Commerce audit. We will review subscription, extensions, catalog, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row orc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Oracle Commerce audit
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
