import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Spryker Agency | B2B & Marketplace Commerce, SEO & Growth",
  description: "Spryker agency for B2B, marketplace and enterprise commerce: management, SEO, PPC, CRO, development and retention, with honest advice on cost and fit.",
  alternates: { canonical: "https://dazzlecommerce.com/spryker-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/spryker-agency/",
    siteName: "Dazzle Commerce",
    title: "Spryker Agency | B2B & Marketplace Commerce, SEO & Growth",
    description: "Spryker agency for B2B, marketplace and enterprise commerce: management, SEO, PPC, CRO, development and retention, with honest advice on cost and fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spryker Agency | B2B & Marketplace Commerce, SEO & Growth",
    description: "Spryker agency for B2B, marketplace and enterprise commerce: management, SEO, PPC, CRO, development and retention, with honest advice on cost and fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Spryker cost?",
    "a": "Spryker is enterprise composable commerce, sold on custom commercial terms rather than a public price list — expect licence or cloud fees, implementation, storefront development, integrations and a team to run it. The honest total is a programme budget, not a subscription line. We scope it against the complexity and revenue it has to carry, and tell you plainly if a simpler platform would serve you better."
  },
  {
    "q": "Is Spryker right for a standard B2C store?",
    "a": "Usually not. Spryker earns its cost on complex B2B, marketplace, multi-store and multi-model commerce. If you sell a standard range to standard customers, a hosted platform will launch faster and cost less to run, and we will recommend accordingly."
  },
  {
    "q": "Spryker or SAP Commerce or Adobe Commerce?",
    "a": "All three serve enterprise complexity; the decision usually turns on business model, existing SAP estate, marketplace ambitions and how composable your team wants to be. Spryker is often the more modular route, SAP the natural fit inside an SAP landscape, Adobe the heavier suite option. We recommend based on your model and capability — not on which generates more billable development."
  },
  {
    "q": "How long does a Spryker implementation take?",
    "a": "Months, not weeks, for most serious scopes — business modelling, storefront build, account or merchant configuration, ERP and payment integrations, testing and training. Timelines compress when scope is disciplined. We phase delivery so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a Spryker store another integrator built?",
    "a": "Yes. Onboarding starts with a documented audit: customisation inventory, upgrade position, store and account configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Can Spryker run a marketplace and B2B together?",
    "a": "Yes — multi-model commerce is a genuine strength, with merchants, company accounts and direct sales in one platform. The caveat is operational: each model needs its own governance, reporting and service discipline, which is where mixed operations quietly fail."
  },
  {
    "q": "Can you migrate us to or from Spryker?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, catalog, pricing, account and merchant data checks, order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the data, the domain, the ad accounts and the email platform, subject to your Spryker contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-industry",
    "value": "B2B",
    "label": "Enterprise buying models"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "MP",
    "label": "Marketplace-ready"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+31%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.2s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Licence, cloud and implementation scoped honestly — platform, storefronts, integrations and team weighed against the complexity you actually have",
  "Stores, merchants, price lists and approval workflows modelled as one operation, not a pile of customisations nobody documented",
  "Reporting by store, merchant, account and margin, so composable flexibility is judged on revenue rather than architecture diagrams"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Enterprise cost, unclear return",
    "body": "A composable programme signed before anyone checked whether the complexity it solves is the complexity you have."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Customisation without governance",
    "body": "Modules extended freely until upgrades become projects in their own right."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Marketplace, half-operated",
    "body": "Merchants onboarded, then commissions, payouts, catalog quality and disputes left to spreadsheets."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Headless, but slow",
    "body": "A bespoke storefront that ships heavy JavaScript and loses the speed composable was bought for."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "B2B workflows half-built",
    "body": "Company accounts, budgets, approvals and quotes demoed at sale, unfinished in production."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Merchandisers locked out",
    "body": "A platform only developers can change, so every campaign and price update waits on a sprint."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "SEO lost in the rebuild",
    "body": "Composable launches that drop canonicals, structured data and internal linking the old store had."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Checkout friction",
    "body": "A custom checkout that ignores cost centres, approval limits and how B2B buyers actually pay."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by account or merchant segment."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Stock that disagrees",
    "body": "ERP, warehouse, merchants and storefront inventory drifting apart, so overselling and cancellations follow."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Integration sprawl",
    "body": "ERP, PIM, OMS and payment integrations overlapping until failures are untraceable."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "An integrator, a marketing agency and an internal team each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Spryker Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchant and merchandising management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Spryker Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per store and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Spryker SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization for composable storefronts — rendering, canonicals and structured data included."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Spryker PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds generated from catalog data that is actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Spryker CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, account buying flows, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Spryker Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by account and segment, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Spryker Development",
    "href": "/ecommerce-development/",
    "body": "Storefront builds, module customisation, API integrations and the performance work composable commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Spryker Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and storefront content produced for the frontend you actually run, not a generic theme."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/aut-catalog.webp",
    "alt": "A vehicle parked beside warehouse shelves stacked with boxes",
    "items": [
      "Product, variant and merchant catalog updates across stores",
      "Categories, attributes and facets kept to a defined taxonomy",
      "Merchandising — cross-sells, bundles and featured ranges",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/b2b-demand.webp",
    "alt": "Two business buyers discussing documents over coffee",
    "items": [
      "Price lists, promotions and shipping configuration per store and account",
      "Company accounts, budgets, approvals and quote configuration",
      "Storefront content, navigation and landing pages in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-management-hero.webp",
    "alt": "Warehouse aisle stacked with boxes and pallets",
    "items": [
      "Order, quote, merchant and payout status monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-growth-assessment-stock-check.webp",
    "alt": "An inspector checking stock with a clipboard",
    "items": [
      "Sales by store, merchant, account and market with period comparison",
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
    "img": "/images/b2b-conversion.webp",
    "alt": "Business people signing a supply agreement at a table",
    "body": "Qualified sessions in each market you sell in, with category and guide content rendered fast and indexed properly — the part composable builds most often forget."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-development-northline-desktop.webp",
    "alt": "Desktop monitor showing a B2B bulk product listing with contract pricing in a warehouse office",
    "body": "More of that traffic buying, from research-led work on category pages, product pages, account flows and a checkout shaped around approvals and terms."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ret-hero.webp",
    "alt": "Store owner packing repeat customer orders beside a laptop in a small eCommerce workspace",
    "body": "Second and third orders won by account and segment, without paying for the click again — which is what makes the composable maths work."
  }
];

const buildItemsA = [
  "Spryker implementation — business model, storefront route and phased launch planning",
  "Headless and classic storefront development with performance budgets and SEO built in",
  "Multi-store, multi-currency and multi-language configuration",
  "Migrations from SAP, Adobe Commerce, Magento and custom platforms",
  "Merchant onboarding, commission and payout configuration for marketplaces"
];

const buildItemsB = [
  "B2B configuration — company accounts, budgets, approvals and quote flows",
  "Module customisation where the standard platform genuinely cannot do the job",
  "API and system integrations — ERP, PIM, OMS, CRM, payments and tax",
  "Performance optimization against Core Web Vitals and real device data",
  "Upgrade management, staging workflow, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure per store",
      "Search and filtering that stays fast at catalog scale",
      "Category page layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and content order",
      "Account price, merchant, stock and delivery messaging",
      "Trust elements — reviews, guarantees, terms clarity"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across account price lists and merchants",
      "Cross-sells that do not interrupt the buying flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, cost centres and approval clarity per account",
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
      "ERP, PIM and OMS",
      "Accounting, commissions and reconciliation"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store, catalog, merchants, SEO, paid media, CRO and retention, plus customisation inventory and integrations. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per store and market, so sequencing is argued on evidence."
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
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by store, merchant and account, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add stores, merchants or account segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Spryker",
    "fit": "Implementation support — business model, storefront, account and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Build a marketplace",
    "fit": "Marketplace build-out — merchant onboarding, commissions, payouts, catalog governance and dispute handling."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Spryker SEO — rendering and indexation, category and product optimization in every store."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Spryker CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by account and segment."
  },
  {
    "goal": "Fix upgrades and customisations",
    "fit": "Technical clean-up — customisation consolidation, upgrade catch-up and performance work on staging first."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane, store and merchant running on one plan, one forecast and one owner."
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
  "On Spryker these three are inseparable. Here they sit in one team, so the price-list fix and the campaign change happen in the same week.",
  "If Spryker is more platform than your complexity needs, we will say so and recommend the simpler option instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by store and account — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Spryker and the ad platforms are reconciled before anyone argues about performance.",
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
    "name": "Kessler Antriebstechnik",
    "sub": "Spryker — B2B industrial drive systems",
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine in a workshop",
    "challenge": "Company accounts buying by phone because budgets, approvals and contract prices never made it into the storefront.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Configure company accounts, budgets and approvals properly, and connect the ERP so contract prices stop drifting.",
    "execution": "Account and approval workflow build, ERP price integration, buyer onboarding and training for the sales team.",
    "result": "Phone ordering fell sharply and account repeat ordering moved online within one quarter.",
    "metrics": [
      {
        "value": "-44%",
        "label": "Phone orders"
      },
      {
        "value": "+28%",
        "label": "Account repeat rate"
      },
      {
        "value": "ERP",
        "label": "Prices synced"
      }
    ]
  },
  {
    "name": "Marktplatz Bau",
    "sub": "Spryker — B2B marketplace, building supplies",
    "img": "/images/international-ecommerce-expansion-market-europe.webp",
    "alt": "Amsterdam canal houses with parcel deliveries stacked outside a shop",
    "challenge": "Merchants onboarded faster than operations could govern them — catalog quality, commissions and payouts all in spreadsheets.",
    "services": "Marketplace operations, development and management.",
    "strategy": "Govern the merchant catalog, automate commissions and payouts, then rebuild category pages around search demand.",
    "execution": "Merchant catalog rules, commission and payout automation, category SEO rebuild and dispute workflow setup.",
    "result": "Merchant disputes halved and organic revenue up 31% in seven months.",
    "metrics": [
      {
        "value": "+31%",
        "label": "Organic revenue"
      },
      {
        "value": "-49%",
        "label": "Merchant disputes"
      },
      {
        "value": "Auto",
        "label": "Payouts"
      }
    ]
  },
  {
    "name": "Alpen Sport Handel",
    "sub": "Spryker — retail, multi-store clean-up",
    "img": "/images/sft-hero.webp",
    "alt": "A group training together in a gym",
    "challenge": "Four country stores, customisations in every module, and upgrades two years behind because nobody dared.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate customisations, catch up upgrades on staging, then fix the product-page experience the speed work exposed.",
    "execution": "Customisation audit and removal, staged upgrade programme, performance budget and lifecycle flows by segment.",
    "result": "Mobile load time nearly halved, a complaint-free upgrade cycle restored, repeat rate up within two quarters.",
    "metrics": [
      {
        "value": "-45%",
        "label": "Mobile load time"
      },
      {
        "value": "4",
        "label": "Stores unified"
      },
      {
        "value": "+22%",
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
              <h1>A Spryker Agency for B2B and Marketplace Models That Outgrew SaaS</h1>
              <p className="lead">Management, marketing, development and creative for Spryker — the composable platform built for complex B2B, marketplace and multi-model commerce — run by a team that owns the trading as well as the architecture.</p>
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
            <h2>Spryker challenges we solve</h2>
            <p className="lead">Spryker gives you enterprise-grade flexibility — B2B accounts, marketplaces, multiple stores and business models — which also means modelling choices have operational consequences. Most of what goes wrong is ungoverned customisation and decisions nobody consciously made.</p>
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
            <h2>Our Spryker services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Spryker specifically.</p>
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
          <p className="spr-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Spryker audit</Link> covers all eight plus the customisation inventory and upgrade position.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Spryker store management</h2>
            <p className="lead">Everything that has to happen every week, in every store and market, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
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
          <p className="spr-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Spryker stores, merchants and B2B operations actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Spryker marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Spryker the first lane has a head start many brands waste: deep catalogs that can win long-tail search demand rigid platforms cannot structure.</p>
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
          <p className="spr-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Spryker development &amp; technology</h2>
            <p className="lead">Spryker is composable at its core, so the work is business modelling, module customisation, APIs and the storefront — planned around the operation the business has to run commercially.</p>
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
          <p className="spr-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section spr-page spr-navy">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Spryker CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and account-based buying leaks in its own places — pricing clarity, approvals, budgets. We measure which step leaks most before changing anything.</p>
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
          <p className="spr-closing spr-closing-navy">
            Spryker checkout and approval logic are custom enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Spryker apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every integration is code to maintain and a contract to renew.</p>
          </div>
          <div className="spr-stack-grid">
            {stackCards.map((c) => (
              <article className="spr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="spr-closing">Every engagement starts with a customisation and integration audit. Across recent Spryker stores we have taken on, consolidation typically removes duplicate tooling and fragile custom code with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Spryker growth process</h2>
            <p className="lead">Six steps. On Spryker the audit has to cover customisations, upgrades and integrations as well as marketing, because an approval rule can cap a whole account segment's conversion rate.</p>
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
          <p className="spr-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Spryker the constraint is as often the account model as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section spr-page">
        <div className="container">
          <div className="spr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Spryker services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most operations need two of these, not all eight.</p>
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
            <h2>Why choose us as your Spryker agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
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
            <h2>Spryker results &amp; case studies</h2>
            <p className="lead">Three Spryker engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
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
            <p className="lead">
              Eight questions that come up in most Spryker conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section spr-page final-cta-blue spr-cta">
        <div className="container">
          <h2>Find out what your Spryker store is costing you</h2>
          <p className="lead">Book a Spryker audit. We will review the store, customisations, upgrade position, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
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
