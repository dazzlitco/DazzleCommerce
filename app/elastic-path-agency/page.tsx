import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Elastic Path Agency | Composable Commerce, SEO & Growth",
  description: "Elastic Path agency for composable enterprise commerce: management, SEO, PPC, CRO, development and retention, with honest advice on cost, catalogs and fit.",
  alternates: { canonical: "https://dazzlecommerce.com/elastic-path-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/elastic-path-agency/",
    siteName: "Dazzle Commerce",
    title: "Elastic Path Agency | Composable Commerce, SEO & Growth",
    description: "Elastic Path agency for composable enterprise commerce: management, SEO, PPC, CRO, development and retention, with honest advice on cost, catalogs and fit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elastic Path Agency | Composable Commerce, SEO & Growth",
    description: "Elastic Path agency for composable enterprise commerce: management, SEO, PPC, CRO, development and retention, with honest advice on cost, catalogs and fit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Elastic Path cost?",
    "a": "Elastic Path is enterprise composable commerce, sold on custom commercial terms rather than a public price list — expect licence, implementation, storefront development, integrations and an internal or partner team to run it. The honest total is a programme budget, not a subscription line. We scope it against the complexity and revenue it has to carry, and tell you plainly if a simpler platform would serve you better."
  },
  {
    "q": "Is Elastic Path right for a mid-sized store?",
    "a": "Only if your complexity is real: many catalogs or price books, account hierarchies, quoting, unusual bundles or multiple business models in one platform. If you sell a standard range to standard customers, composable enterprise tooling is cost without payoff, and we will recommend accordingly."
  },
  {
    "q": "Elastic Path or commercetools or Shopify Plus?",
    "a": "Elastic Path and commercetools both serve composable enterprise builds; the decision usually turns on B2B depth, catalog and pricing model, and how much your team wants to build versus configure. Shopify Plus trades that control for speed and simplicity. We recommend based on your catalog, accounts and internal capability — not on which generates more billable development."
  },
  {
    "q": "How long does an Elastic Path implementation take?",
    "a": "Months, not weeks, for most serious scopes — catalog and pricing modelling, storefront build, account and quoting configuration, ERP and payment integrations, testing and training. Timelines compress when scope is disciplined. We phase delivery so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over an Elastic Path store another integrator built?",
    "a": "Yes. Onboarding starts with a documented audit: catalog and price-book model, extension inventory, account configuration, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need a headless storefront?",
    "a": "Elastic Path is API-first, so a frontend has to be built or adopted — that is the honest cost of composable flexibility. How ambitious it needs to be is the real question, and storefront tooling has narrowed the gap for standard cases. We assess it against your roadmap rather than selling a bespoke build as a default."
  },
  {
    "q": "Can you migrate us to or from Elastic Path?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, catalog, pricing and account data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the data, the domain, the ad accounts and the email platform, subject to your Elastic Path contract. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "API",
    "label": "Composable core"
  },
  {
    "icon": "fa-solid fa-book-open",
    "value": "PB",
    "label": "Price books & catalogs"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+27%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.0s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Licence and implementation scoped honestly — platform, storefront, integrations and team weighed against the complexity you actually have",
  "Catalogs, price books, accounts and promotions modelled as one operation, not a pile of extensions nobody documented",
  "Reporting by account, catalog and margin, so composable flexibility is judged on revenue rather than architecture diagrams"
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
    "title": "Catalogs multiplied, governance none",
    "body": "Unlimited catalogs and price books created freely, until nobody knows which customer sees which price."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Extensions nobody owns",
    "body": "Custom commerce extensions and integrations built once, documented never, feared at every change."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Headless, but slow",
    "body": "A bespoke storefront that ships heavy JavaScript and loses the speed composable was bought for."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "B2B workflows half-built",
    "body": "Account hierarchies, quoting and approvals demoed at sale, unfinished in production."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Merchandisers locked out",
    "body": "A platform only developers can change, so every campaign waits on a sprint."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "SEO lost in the rebuild",
    "body": "Composable launches that drop canonicals, structured data and internal linking the old store had."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Checkout friction",
    "body": "A custom checkout that ignores account terms, split payments and how B2B buyers actually approve orders."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by account or segment."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "Stock that disagrees",
    "body": "ERP, warehouse and commerce inventory drifting apart, so overselling and cancellations follow."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Integration sprawl",
    "body": "iPaaS flows, webhooks and point integrations overlapping until failures are untraceable."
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
    "title": "Elastic Path Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day catalog, price-book, account and merchandising management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Elastic Path Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per catalog and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Elastic Path SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization for composable storefronts — rendering, canonicals and structured data included."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Elastic Path PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds generated from catalog data that is actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Elastic Path CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, account buying flows, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Elastic Path Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by account and segment, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Elastic Path Development",
    "href": "/ecommerce-development/",
    "body": "Storefront builds, commerce extensions, API integrations and the performance work composable commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Elastic Path Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and storefront content produced for the frontend you actually run, not a generic theme."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/aus-ind-electronics.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "items": [
      "Product, variant and bundle updates across catalogs",
      "Categories, attributes and custom fields kept to a defined taxonomy",
      "Merchandising — cross-sells, dynamic bundles and featured ranges",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/b2b-acquisition.webp",
    "alt": "A procurement team meeting around a desk",
    "items": [
      "Price books, promotions and shipping configuration per account and market",
      "Account hierarchies, quoting and approval configuration",
      "Storefront content, navigation and landing pages in each language"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/ecommerce-growth-assessment-checkout.webp",
    "alt": "Laptop showing an online checkout order summary page",
    "items": [
      "Order, quote and payment status monitored",
      "Carrier, pickup and delivery-promise configuration",
      "Returns, cancellations and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-growth-assessment-statistics.webp",
    "alt": "Printed performance charts and a laptop used to review eCommerce market data",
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
    "img": "/images/ecommerce-seo-hero.webp",
    "alt": "Search analytics charts on a laptop screen",
    "body": "Qualified sessions in each market you sell in, with category and guide content rendered fast and indexed properly — the part composable builds most often forget."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/ecommerce-ppc-hero.webp",
    "alt": "Advertising performance dashboard on a laptop",
    "body": "More of that traffic buying, from research-led work on category pages, product pages, account flows and a checkout shaped around approval and terms."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/email-retention-marketing-hero.webp",
    "alt": "Phone showing unread email notifications",
    "body": "Second and third orders won by account and segment, without paying for the click again — which is what makes the composable maths work."
  }
];

const buildItemsA = [
  "Elastic Path implementation — catalog modelling, storefront route and phased launch planning",
  "Headless storefront development with performance budgets and SEO built in",
  "Multi-catalog, multi-currency and multi-market configuration",
  "Migrations from SAP, Adobe Commerce, Magento and custom platforms",
  "Merchandiser tooling and promotions setup your team can run without a sprint"
];

const buildItemsB = [
  "B2B configuration — account hierarchies, quoting, approvals and account pricing",
  "Commerce extensions where the standard model genuinely cannot do the job",
  "API and system integrations — ERP, PIM, OMS, CRM, payments and tax",
  "Performance optimization against Core Web Vitals and real device data",
  "Integration monitoring, staging workflow and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and catalog structure per market",
      "Search and filtering that stays fast at catalog scale",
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
      "Cart behaviour across account price books and bundles",
      "Cross-sells that do not interrupt the buying flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, payment terms and approval clarity per account",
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
      "CRM",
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
    "body": "Store, catalogs, SEO, paid media, CRO and retention, plus extension inventory and integrations. You keep the document either way."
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
    "body": "Weekly delivery against a shared board, with all development going through staging before it touches the live store."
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
    "goal": "Launch on Elastic Path",
    "fit": "Implementation support — catalog model, storefront, account and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Untangle catalogs and pricing",
    "fit": "Catalog governance — price-book audit, account mapping and a model merchandisers can actually run."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Elastic Path SEO — rendering and indexation, category and product optimization in every market."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Elastic Path CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by account and segment."
  },
  {
    "goal": "Fix extensions and integrations",
    "fit": "Technical clean-up — extension consolidation, integration monitoring and performance work on staging first."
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
  "On Elastic Path these three are inseparable. Here they sit in one team, so the price-book fix and the campaign change happen in the same week.",
  "If Elastic Path is more platform than your complexity needs, we will say so and recommend the simpler option instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by account and catalog — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Elastic Path and the ad platforms are reconciled before anyone argues about performance.",
  "Specialists per discipline rather than generalists spread thin, coordinated by one account lead who owns the number.",
  "Staging, version control, code review and rollback. No storefront releases live on a Friday afternoon.",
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
    "name": "Meridian Electrical",
    "sub": "Elastic Path — B2B distribution",
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "challenge": "Eleven price books, three catalogs and no agreement on which account saw which price — margin leaking through every quote.",
    "services": "Catalog governance, B2B configuration and management.",
    "strategy": "Audit the price-book model, consolidate to governed account pricing, then rebuild quoting around it.",
    "execution": "Price-book consolidation, account hierarchy rebuild, quote workflow training and margin reporting by account.",
    "result": "Quote turnaround halved and margin leakage closed within one quarter.",
    "metrics": [
      {
        "value": "-52%",
        "label": "Quote turnaround"
      },
      {
        "value": "11→4",
        "label": "Price books"
      },
      {
        "value": "+18%",
        "label": "Account repeat rate"
      }
    ]
  },
  {
    "name": "Casa Forma",
    "sub": "Elastic Path — furniture, multi-market",
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "challenge": "A composable storefront that looked superb in four markets and ranked in none, because category content rendered client-side.",
    "services": "Development, SEO and creative.",
    "strategy": "Fix rendering and indexation per market, then rebuild category content around real search demand.",
    "execution": "Server-rendering and metadata overhaul, hreflang and sitemap rebuild, localized category content programme.",
    "result": "Organic revenue up 27% in seven months across the four markets.",
    "metrics": [
      {
        "value": "+27%",
        "label": "Organic revenue"
      },
      {
        "value": "4",
        "label": "Markets localized"
      },
      {
        "value": "2.0s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Northbeam Outdoors",
    "sub": "Elastic Path — retail, extension clean-up",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "challenge": "Custom extensions for every request, integrations failing silently, and merchandisers queuing for developer time to run a promotion.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate extensions, instrument integrations, then hand merchandising back to the trading team.",
    "execution": "Extension audit and removal, integration monitoring, promotions tooling setup and lifecycle flows by segment.",
    "result": "Promotion lead time fell from weeks to days and repeat rate rose within two quarters.",
    "metrics": [
      {
        "value": "-61%",
        "label": "Promo lead time"
      },
      {
        "value": "9",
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
              <Pill icon="fa-solid fa-store">Elastic Path Agency</Pill>
              <h1>An Elastic Path Agency for Complex Catalogs and Buying Models</h1>
              <p className="lead">Management, marketing, development and creative for Elastic Path — composable, API-first commerce built for unlimited catalogs, price books, account hierarchies and quoting — run by a team that owns the trading as well as the architecture.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row elp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Elastic Path audit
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
            <h2>Elastic Path challenges we solve</h2>
            <p className="lead">Elastic Path gives you enterprise-grade flexibility — unlimited catalogs, price books, account hierarchies, quoting — which also means modelling choices have operational consequences. Most of what goes wrong is ungoverned complexity and decisions nobody consciously made.</p>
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
            <h2>Our Elastic Path services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Elastic Path specifically.</p>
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
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Elastic Path audit</Link> covers all eight plus the catalog model and extension inventory.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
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
            <h2>Elastic Path store management</h2>
            <p className="lead">Everything that has to happen every week, in every catalog and market, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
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
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Elastic Path catalogs, price books and account operations actually behave.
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
            <h2>Elastic Path marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Elastic Path the first lane has a head start many brands waste: a fast custom storefront that can publish category content rigid platforms cannot.</p>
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
            Detail on each lane lives on{" "}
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
            <h2>Elastic Path development &amp; technology</h2>
            <p className="lead">Elastic Path is composable at its core, so the work is catalog modelling, extensions, APIs and the storefront — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="elp-build-img"
            src="/images/our-technology-stack-data-viz.webp"
            alt="Screen showing eCommerce performance data visualisation"
            width={1920}
            height={960}
          />
          <p className="elp-build-intro">Ten areas we work in on Elastic Path. The catalog and price-book model is where most engagements start, because it is usually where cost and confusion quietly accumulate.</p>
          <div className="elp-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="elp-closing">
            The full engineering process, stack and QA approach sits on our{" "}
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
            <h2>Elastic Path CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and account-based buying leaks in its own places — pricing clarity, approvals, terms. We measure which step leaks most before changing anything.</p>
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
            Elastic Path checkout and promotion logic are custom enough to help or to hurt. We change them against evidence, using the method on the{" "}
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
            <h2>Elastic Path apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every extension and integration is code to maintain and a contract to renew.</p>
          </div>
          <div className="elp-stack-grid">
            {stackCards.map((c) => (
              <article className="elp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="elp-closing">Every engagement starts with an extension and integration audit. Across recent Elastic Path stores we have taken on, consolidation typically removes duplicate tooling and fragile custom code with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Elastic Path growth process</h2>
            <p className="lead">Six steps. On Elastic Path the audit has to cover catalogs, price books and integrations as well as marketing, because a pricing rule can cap a whole account segment's conversion rate.</p>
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
          <p className="elp-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Elastic Path the constraint is as often the pricing model as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section elp-page">
        <div className="container">
          <div className="elp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Elastic Path services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most operations need two of these, not all eight.</p>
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
            <h2>Why choose us as your Elastic Path agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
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
            <h2>Elastic Path results &amp; case studies</h2>
            <p className="lead">Three Elastic Path engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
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
            <h2>Elastic Path FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Elastic Path conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section elp-page final-cta-blue elp-cta">
        <div className="container">
          <h2>Find out what your Elastic Path store is costing you</h2>
          <p className="lead">Book an Elastic Path audit. We will review the store, catalog and price-book model, extensions, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row elp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Elastic Path audit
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
