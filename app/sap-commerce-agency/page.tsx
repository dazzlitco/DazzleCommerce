import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "SAP Commerce Agency | SAP Commerce Cloud Management & Growth",
  description: "SAP Commerce agency for SAP Commerce Cloud: management, SEO, PPC, CRO, development and retention, with honest advice on licensing, upgrades and fit.",
  alternates: { canonical: "https://dazzlecommerce.com/sap-commerce-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/sap-commerce-agency/",
    siteName: "Dazzle Commerce",
    title: "SAP Commerce Agency | SAP Commerce Cloud Management & Growth",
    description: "SAP Commerce agency for SAP Commerce Cloud: management, SEO, PPC, CRO, development and retention, with honest advice on licensing, upgrades and fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SAP Commerce Agency | SAP Commerce Cloud Management & Growth",
    description: "SAP Commerce agency for SAP Commerce Cloud: management, SEO, PPC, CRO, development and retention, with honest advice on licensing, upgrades and fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does SAP Commerce Cloud cost?",
    "a": "SAP Commerce Cloud is enterprise software sold on custom commercial terms rather than a public price list — expect cloud subscription, implementation, storefront development, integrations and a team to run it. The honest total is a programme budget, not a subscription line. We scope it against the complexity and revenue it has to carry, and tell you plainly if a simpler platform would serve you better."
  },
  {
    "q": "Is SAP Commerce right outside an SAP estate?",
    "a": "It can be, but be honest about the fit. Its deepest advantage is native connection to SAP ERP and the wider SAP portfolio; outside that estate you are paying enterprise prices without the integration dividend, and composable or SaaS options may serve you better. We will tell you when they do."
  },
  {
    "q": "SAP Commerce or Spryker or Adobe Commerce?",
    "a": "All three serve enterprise complexity; the decision usually turns on existing SAP estate, business model, marketplace ambitions and how composable your team wants to be. SAP is the natural fit inside an SAP landscape, Spryker the more modular route, Adobe the heavier suite option. We recommend based on your model and capability — not on which generates more billable development."
  },
  {
    "q": "How long does an SAP Commerce implementation take?",
    "a": "Months, not weeks, for most serious scopes — catalog modelling, storefront build, account configuration, ERP and payment integrations, testing and training. Timelines compress when scope is disciplined. We phase delivery so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over an SAP Commerce store another integrator built?",
    "a": "Yes. Onboarding starts with a documented audit: extension inventory, upgrade position, catalog and account configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Should we move from Hybris on-premise to SAP Commerce Cloud?",
    "a": "Usually yes eventually — support horizons, upgrade cadence and infrastructure burden all point that way — but the move should be scoped as a programme with an extension audit first, not a lift-and-shift of every customisation you accumulated. Some of that code should not make the journey."
  },
  {
    "q": "Can you migrate us to or from SAP Commerce?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, catalog, pricing and account data checks, order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the data, the domain, the ad accounts and the email platform, subject to your SAP contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-building",
    "value": "SAP",
    "label": "Native ERP connection"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "B2B/B2C",
    "label": "Both buying models"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+24%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.4s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Licence and implementation scoped honestly — cloud subscription, storefront, integrations and team weighed against the complexity you actually have",
  "Catalogs, price lists, accounts and promotions modelled as one operation, not a pile of extensions nobody documented",
  "Reporting by account, catalog and margin, so enterprise flexibility is judged on revenue rather than architecture diagrams"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Enterprise cost, unclear return",
    "body": "A cloud contract renewed before anyone checked whether the capabilities it funds are the ones trading needs."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Extensions nobody owns",
    "body": "Custom extensions and integrations built once, documented never, feared at every upgrade."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Upgrades deferred forever",
    "body": "Version updates postponed because nobody knows which customisations will break."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Storefront stuck in the past",
    "body": "A Spartacus or accelerator frontend that feels a decade old next to competitors."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "B2B workflows half-built",
    "body": "Account hierarchies, budgets, approvals and quotes demoed at sale, unfinished in production."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Merchandisers locked out",
    "body": "A platform only developers and consultants can change, so every campaign waits on a release train."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "SEO lost in the rebuild",
    "body": "Relaunches that drop canonicals, structured data and internal linking the old store had."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Checkout friction",
    "body": "A checkout that ignores account terms, cost centres and how B2B buyers actually approve orders."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by account or segment."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Stock that disagrees",
    "body": "ERP, warehouse and commerce inventory drifting apart despite the SAP badge on both."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Integration sprawl",
    "body": "Middleware, point integrations and batch jobs overlapping until failures are untraceable."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A systems integrator, a marketing agency and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "SAP Commerce Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day catalog, price-list, account and merchandising management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "SAP Commerce Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per catalog and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "SAP Commerce SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization for SAP storefronts — rendering, canonicals and structured data included."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "SAP Commerce PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds generated from catalog data that is actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "SAP Commerce CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, account buying flows, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "SAP Commerce Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by account and segment, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "SAP Commerce Development",
    "href": "/ecommerce-development/",
    "body": "Storefront builds, extension development, API integrations, upgrades and the performance work enterprise commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "SAP Commerce Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and storefront content produced for the frontend you actually run, not a generic accelerator."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/aus-ind-beauty.webp",
    "alt": "Shelves of blue and white skincare products in a bright store",
    "items": [
      "Product, variant and bundle updates across catalogs",
      "Categories, classifications and attributes kept to a defined taxonomy",
      "Merchandising — cross-sells, up-sells and featured ranges",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/ecommerce-audit-hero.webp",
    "alt": "Senior strategists reviewing eCommerce performance charts during an audit session",
    "items": [
      "Price lists, promotions and shipping configuration per account and market",
      "Account hierarchies, budgets, approvals and quote configuration",
      "Storefront content, navigation and landing pages in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-web-design-basket-checkout.webp",
    "alt": "Laptop and phone showing an ecommerce checkout beside a cup of coffee",
    "items": [
      "Order, quote and payment status monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/our-technology-stack-analytics.webp",
    "alt": "Analytics workspace showing eCommerce performance charts",
    "items": [
      "Sales by account, catalog, category and market with period comparison",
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
    "img": "/images/artcat-hero.webp",
    "alt": "Laptop showing a search engine results page used to research category page demand",
    "body": "Qualified sessions in each market you sell in, with category and guide content rendered fast and indexed properly — the part enterprise builds most often forget."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/crg-hero.webp",
    "alt": "Shopper entering card details at an online store checkout, the step where most eCommerce conversion is lost",
    "body": "More of that traffic buying, from research-led work on category pages, product pages, account flows and a checkout shaped around approvals and terms."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/tlv-hero.webp",
    "alt": "Returning customer shopping online at home, the repeat purchase a retention curve is built from",
    "body": "Second and third orders won by account and segment, without paying for the click again — which is what makes the enterprise maths work."
  }
];

const buildItemsA = [
  "SAP Commerce Cloud implementation — catalog modelling, storefront route and phased launch planning",
  "Spartacus and headless storefront development with performance budgets and SEO built in",
  "Multi-catalog, multi-currency and multi-market configuration",
  "Migrations from Hybris on-premise, Adobe Commerce, Magento and custom platforms",
  "Backoffice and merchandising setup your team can run without a release train"
];

const buildItemsB = [
  "B2B configuration — account hierarchies, budgets, approvals and quote flows",
  "Extension development where the standard platform genuinely cannot do the job",
  "API and system integrations — S/4HANA, ERP, PIM, OMS, CRM, payments and tax",
  "Performance optimization against Core Web Vitals and real device data",
  "Upgrade management, staging workflow, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and catalog structure per market",
      "Search and faceting that stays fast at catalog scale",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Account price, stock and delivery messaging",
      "Trust elements — reviews, guarantees, terms clarity"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across account price lists and bundles",
      "Cross-sells that do not interrupt the buying flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, cost centres and approval clarity per account",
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
      "CRM and SAP Customer Data",
      "ERP, PIM and OMS",
      "Accounting and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalogs, SEO, paid media, CRO and retention, plus extension inventory, upgrade position and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per catalog and market, so sequencing is argued on evidence."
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
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by account and catalog, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add catalogs, markets or account segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on SAP Commerce",
    "fit": "Implementation support — catalog model, storefront, account and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Move from Hybris to cloud",
    "fit": "Cloud migration — extension audit, upgrade path, data checks and a rankings-protection plan before anything moves."
  },
  {
    "goal": "Grow organic sales",
    "fit": "SAP Commerce SEO — rendering and indexation, category and product optimization in every market."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "SAP Commerce CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by account and segment."
  },
  {
    "goal": "Fix upgrades and extensions",
    "fit": "Technical clean-up — extension consolidation, upgrade catch-up and performance work on staging first."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane and catalog running on one plan, one forecast and one owner."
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
  "On SAP Commerce these three are inseparable. Here they sit in one team, so the price-list fix and the campaign change happen in the same week.",
  "If SAP Commerce is more platform than your complexity needs — or the wrong fit outside an SAP estate — we will say so and recommend the simpler option.",
  "We report contribution after ad spend and COGS, by account and catalog — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, SAP Commerce and the ad platforms are reconciled before anyone argues about performance.",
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
    "name": "Hartwell Industrial",
    "sub": "SAP Commerce — B2B distribution",
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "challenge": "Contract pricing in the ERP, list pricing in the storefront, and account buyers phoning orders in rather than trusting either.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Reconcile ERP and storefront pricing, configure account hierarchies and approvals, then onboard buyers properly.",
    "execution": "Price integration rebuild, account and approval workflow setup, buyer training and margin reporting by account.",
    "result": "Phone ordering fell sharply and account repeat ordering moved online within one quarter.",
    "metrics": [
      {
        "value": "-39%",
        "label": "Phone orders"
      },
      {
        "value": "+25%",
        "label": "Account repeat rate"
      },
      {
        "value": "ERP",
        "label": "Prices synced"
      }
    ]
  },
  {
    "name": "Maison Verre",
    "sub": "SAP Commerce — retail, multi-market",
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "challenge": "A Spartacus storefront that looked superb in six markets and ranked in none, because category content was never rendered for search.",
    "services": "Development, SEO and creative.",
    "strategy": "Fix rendering and indexation per market, then rebuild category content around real search demand.",
    "execution": "Metadata and sitemap overhaul, hreflang rebuild, localized category content programme and performance budget.",
    "result": "Organic revenue up 24% in seven months across the six markets.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Organic revenue"
      },
      {
        "value": "6",
        "label": "Markets localized"
      },
      {
        "value": "2.4s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Nordwerk Tools",
    "sub": "SAP Commerce — extension clean-up",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "challenge": "Extensions for every request, upgrades two years behind, and merchandisers queuing for release trains to run a promotion.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate extensions, catch up upgrades on staging, then hand merchandising back to the trading team.",
    "execution": "Extension audit and removal, staged upgrade programme, promotions tooling setup and lifecycle flows by segment.",
    "result": "Promotion lead time fell from weeks to days and repeat rate rose within two quarters.",
    "metrics": [
      {
        "value": "-58%",
        "label": "Promo lead time"
      },
      {
        "value": "12",
        "label": "Extensions removed"
      },
      {
        "value": "+19%",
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
              <Pill icon="fa-solid fa-store">SAP Commerce Agency</Pill>
              <h1>An SAP Commerce Agency for Enterprises That Need Trading, Not Just Technology</h1>
              <p className="lead">Management, marketing, development and creative for SAP Commerce Cloud — the enterprise platform evolved from Hybris, natively connected to the SAP estate — run by a team that owns the trading as well as the technology.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sap-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an SAP Commerce audit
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
            <h2>SAP Commerce challenges we solve</h2>
            <p className="lead">SAP Commerce gives you enterprise-grade depth — catalogs, account hierarchies, B2B and B2C in one platform, native SAP integration — which also means modelling choices have operational consequences. Most of what goes wrong is ungoverned extension sprawl and decisions nobody consciously made.</p>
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
            <h2>Our SAP Commerce services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on SAP Commerce specifically.</p>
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
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">SAP Commerce audit</Link> covers all eight plus the extension inventory and upgrade position.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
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
            <h2>SAP Commerce store management</h2>
            <p className="lead">Everything that has to happen every week, in every catalog and market, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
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
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way SAP Commerce catalogs, accounts and B2B operations actually behave.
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
            <h2>SAP Commerce marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On SAP Commerce the first lane has a head start many brands waste: deep catalogs that can win long-tail search demand rigid platforms cannot structure.</p>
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
            Detail on each lane lives on{" "}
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
            <h2>SAP Commerce development &amp; technology</h2>
            <p className="lead">SAP Commerce is a platform to be extended carefully, so the work is catalog modelling, extensions, APIs and the storefront — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="sap-build-img"
            src="/images/ecommerce-growth-assessment-hero.webp"
            alt="Team reviewing an eCommerce growth plan in an office"
            width={1920}
            height={960}
          />
          <p className="sap-build-intro">Ten areas we work in on SAP Commerce. The extension inventory and upgrade position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="sap-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="sap-closing">
            The full engineering process, stack and QA approach sits on our{" "}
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
            <h2>SAP Commerce CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and account-based buying leaks in its own places — pricing clarity, approvals, budgets. We measure which step leaks most before changing anything.</p>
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
            SAP Commerce checkout and approval logic are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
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
            <h2>SAP Commerce apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every extension and integration is code to maintain and a contract to renew.</p>
          </div>
          <div className="sap-stack-grid">
            {stackCards.map((c) => (
              <article className="sap-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sap-closing">Every engagement starts with an extension and integration audit. Across recent SAP Commerce stores we have taken on, consolidation typically removes duplicate tooling and fragile custom code with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our SAP Commerce growth process</h2>
            <p className="lead">Six steps. On SAP Commerce the audit has to cover extensions, upgrades and integrations as well as marketing, because an approval rule can cap a whole account segment's conversion rate.</p>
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
          <p className="sap-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On SAP Commerce the constraint is as often the account model as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section sap-page">
        <div className="container">
          <div className="sap-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>SAP Commerce services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most operations need two of these, not all eight.</p>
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
            <h2>Why choose us as your SAP Commerce agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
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
            <h2>SAP Commerce results &amp; case studies</h2>
            <p className="lead">Three SAP Commerce engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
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
            <h2>SAP Commerce FAQs</h2>
            <p className="lead">
              Eight questions that come up in most SAP Commerce conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section sap-page final-cta-blue sap-cta">
        <div className="container">
          <h2>Find out what your SAP Commerce store is costing you</h2>
          <p className="lead">Book an SAP Commerce audit. We will review the store, extensions, upgrade position, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sap-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an SAP Commerce audit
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
