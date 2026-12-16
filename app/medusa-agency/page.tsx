import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";

export const metadata: Metadata = {
  title: "Medusa Agency | Headless Commerce Management, SEO & Growth",
  description: "Medusa agency for open-source headless stores: management, SEO, PPC, CRO, development and retention, with honest advice on self-hosting, Medusa Cloud and total cost.",
  alternates: { canonical: "https://dazzlecommerce.com/medusa-agency/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/medusa-agency/",
    siteName: "Dazzle Commerce",
    title: "Medusa Agency | Headless Commerce Management, SEO & Growth",
    description: "Medusa agency for open-source headless stores: management, SEO, PPC, CRO, development and retention, with honest advice on self-hosting, Medusa Cloud and total cost.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medusa Agency | Headless Commerce Management, SEO & Growth",
    description: "Medusa agency for open-source headless stores: management, SEO, PPC, CRO, development and retention, with honest advice on self-hosting, Medusa Cloud and total cost.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does Medusa cost?",
    "a": "The Medusa core is open source under the MIT licence, so there is no platform licence fee to start — but that is not the same as free. Hosting or Medusa Cloud, the headless storefront build, integrations, payment fees and ongoing development are the real bill, and they need a developer-capable team. We scope total cost of ownership against revenue before recommending it."
  },
  {
    "q": "Is Medusa right for a team without developers?",
    "a": "Medusa rewards teams with genuine development capacity. Without it, upgrades, integrations and storefront changes queue behind whoever can code, and a hosted platform would have served you better. We will say that plainly in the audit."
  },
  {
    "q": "Medusa or Shopify Plus or Saleor?",
    "a": "Usually it turns on control versus convenience. Medusa gives you an open-source, modular backend and complete storefront freedom with no transaction-fee model, in exchange for owning hosting, upgrades and frontend development. Shopify trades that control for speed and simplicity; Saleor is the closest open-source alternative, GraphQL-native and Python-based. We recommend on your catalog, markets and engineering capacity — not on which generates more billable build."
  },
  {
    "q": "How long does a Medusa implementation take?",
    "a": "Weeks to months depending on scope — discovery, storefront build, catalog and pricing configuration, payment and ERP integrations, data migration, testing and training. Timelines compress when scope is disciplined and expand when every legacy process must be replicated. We phase the build so trading starts on a solid core rather than waiting for everything at once."
  },
  {
    "q": "Can you take over a Medusa store another agency built?",
    "a": "Yes. Onboarding starts with a documented audit: codebase and version position, modules and workflows configuration, integrations, storefront performance and tracking reconciliation. You keep that document whether or not we continue, and it tells us both what we actually inherited."
  },
  {
    "q": "Do we need a custom headless storefront on Medusa?",
    "a": "Medusa is headless by design, so some frontend is always yours — the question is how custom. A starter storefront, properly finished, serves many stores well; a fully bespoke build earns its cost when brand experience, multiple frontends or an app genuinely require it. We assess against your roadmap rather than selling the biggest build."
  },
  {
    "q": "Can you migrate us to or from Medusa?",
    "a": "Both directions. Migrations are scoped as projects: URL mapping and redirects per language, catalog and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, data, domain, ad accounts and email platform, subject to any Medusa cloud contract. We work under our own logins, in your repositories where possible. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-code",
    "value": "Node/TS",
    "label": "Developer-first core"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "API",
    "label": "Headless storefront"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+24%",
    "label": "Conversion rate"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.1s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Hosting and total cost scoped honestly — open-source core, cloud options and development weighed against trading needs",
  "Modules, workflows and admin dashboard configured as one operation, not a pile of disconnected code",
  "Reporting by channel, language and margin, so expansion decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Build cost, unclear return",
    "body": "A headless programme signed before anyone checked whether the flexibility it buys is the flexibility you need."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Integration sprawl",
    "body": "Apps, plugins and custom code overlapping until nobody knows which system owns pricing, stock or orders."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Upgrades deferred forever",
    "body": "Version upgrades postponed because customisations were never documented and the storefront is coupled to old APIs."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "One market, translated later",
    "body": "A store built for one country, then machine-translated for others with local payment, tax and delivery ignored."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "B2B rules in spreadsheets",
    "body": "Customer pricing, approvals and quotes maintained outside the platform that was chosen to handle them."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Storefront content gone stale",
    "body": "Landing pages built at launch and never touched, while campaigns point at generic category pages."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow headless storefront",
    "body": "Heavy frontend bundles and unoptimised media turning an API-first backend into a slow shop window."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in migration",
    "body": "URL structure, canonicals and language versions mishandled moving onto or off the platform."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Payment methods, shipping rules and account flows that ignore how each market actually buys."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat — no lifecycle automation by segment, channel or language."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "ERP, warehouse and storefront inventory drifting apart, so overselling and cancellations follow."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Split vendors",
    "body": "A development agency, a marketing freelancer and an internal team each owning a slice, nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Medusa Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and channel management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "Medusa Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition across search, paid, social, email and content, planned per channel and language."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Medusa SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language and market you sell in."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Medusa PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Medusa CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Medusa Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing by segment and language, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "Medusa Development",
    "href": "/ecommerce-development/",
    "body": "Storefront and backend development, modules and integrations, upgrades and performance work."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "Medusa Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and landing-page content, localised properly rather than translated at the last minute."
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
      "Product, variant and pricing updates across channels and markets",
      "Categories, attributes and taxonomy kept to a defined structure",
      "Merchandising — collections, cross-sells and accessories",
      "Media management and image-quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "items": [
      "Workflows, store API and promotion configuration per market",
      "B2B pricing, customer groups and approval flows",
      "Content pages, navigation and landing pages in each language"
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
      "Returns, cancellations and exceptions reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ret-unbox.webp",
    "alt": "Hands holding a branded delivery box, the unboxing moment that sets up a second order",
    "items": [
      "Sales by channel, language, category and product with period comparison",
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
    "body": "Qualified sessions in each market and language you sell in, with landing and category content written for that audience rather than translated as an afterthought."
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
    "body": "Second and third orders won by segment and language without paying for the click again — which is what makes the platform maths work."
  }
];

const buildItemsA = [
  "Medusa implementation — hosting or cloud choice, phased launch planning",
  "Headless storefront build and customisation with performance budgets",
  "Multi-language, multi-currency and tax configuration per market",
  "Migrations from Shopify, WooCommerce, Magento and custom platforms",
  "Custom features assessed honestly against apps and existing modules"
];

const buildItemsB = [
  "B2B configuration — regions, approvals and quote flows",
  "API and system integrations — ERP, PIM, WMS, POS, CRM and payments",
  "Custom modules where the platform genuinely cannot do the job",
  "Performance optimization against Core Web Vitals and real device data",
  "Upgrade management, staging workflow, monitoring and incident response"
];

const journeyLabels = [
  "Homepage",
  "Category",
  "Product",
  "Cart",
  "Checkout",
  "Purchase"
];

const conversionCards = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure per language",
      "Search and filtering that stays fast at catalog scale",
      "Category layout, content and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product-page structure and content order",
      "Variant, stock and delivery messaging",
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
      "Checkout fields, local payments and delivery clarity per market",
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
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus codebase, version position and integrations on Medusa. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Identify Growth Opportunities",
    "body": "Everything the audit found, sized by likely revenue impact and effort per channel and language, so sequencing is argued on evidence."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan with a detailed first ninety days, named owners, a measurement framework and the numbers we expect to move."
  },
  {
    "num": "04",
    "title": "Implement",
    "body": "Weekly delivery against a shared board, with development and upgrades going through staging before they touch the live store."
  },
  {
    "num": "05",
    "title": "Measure & Optimize",
    "body": "Monthly reporting on revenue, conversion rate, AOV and repeat rate by channel and language, plus what we learned and what changes."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Budget into what proved out, cut what did not, and add languages, channels or B2B segments once the operation can carry them."
  }
];

const fitRows: { goal: string; fit: string }[] = [
  {
    "goal": "Launch on Medusa",
    "fit": "Implementation — hosting or cloud choice, storefront, catalog and integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Sell in a new country",
    "fit": "Market expansion — language, currency, tax, payment and carrier configuration with localised SEO from day one."
  },
  {
    "goal": "Grow organic sales",
    "fit": "Medusa SEO — technical foundation, language versions, category and product optimization in every market."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "Medusa CRO — research, prioritised hypotheses and testing across category, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows and segmentation by customer group and language."
  },
  {
    "goal": "Fix upgrades and integrations",
    "fit": "Technical clean-up — integration consolidation, upgrade catch-up and performance work on staging first."
  },
  {
    "goal": "Scale an established operation",
    "fit": "Integrated growth strategy — every lane, channel and language on one plan, one forecast and one owner."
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
  "On Medusa these three are inseparable. Here they sit in one team, so the integration fix and the campaign change happen in the same week.",
  "If Medusa is the wrong fit for your team or markets, we will say so and recommend the simpler platform instead of selling the bigger programme.",
  "We report contribution after ad spend and COGS, by channel and language — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, Medusa and the ad platforms are reconciled before anyone argues about performance.",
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
    "name": "Northline Supply",
    "sub": "Medusa — B2B parts & supplies",
    "img": "/images/ecommerce-development-northline-desktop.webp",
    "alt": "Desktop monitor showing a B2B bulk product listing with contract pricing in a warehouse",
    "challenge": "Contract pricing and bulk ordering forced into a hosted platform that fought every B2B requirement, with quotes handled by email.",
    "services": "Medusa build, B2B modules and management.",
    "strategy": "Rebuild on Medusa with customer-group pricing, quote workflows and an ERP integration, keeping the storefront fast and plain.",
    "execution": "Custom pricing module, workflow automation, ERP sync and admin training.",
    "result": "Quote turnaround fell and repeat B2B ordering moved online within a quarter.",
    "metrics": [
      {
        "value": "+28%",
        "label": "B2B repeat rate"
      },
      {
        "value": "-35%",
        "label": "Manual quotes"
      },
      {
        "value": "1.9s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Marenne Skin",
    "sub": "Medusa — beauty, headless storefront",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "challenge": "A content-led beauty brand whose hosted theme could not carry the routine-led shopping experience the marketing team kept designing.",
    "services": "Headless storefront, CRO and retention.",
    "strategy": "Next.js storefront on Medusa with routine bundles, ingredient content and lifecycle flows by skin concern.",
    "execution": "Storefront rebuild, bundle logic, search and email automation.",
    "result": "Conversion and repeat rate rose together after launch, with content finally shippable without a developer ticket.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Conversion rate"
      },
      {
        "value": "+19%",
        "label": "Repeat rate"
      },
      {
        "value": "2.1s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Atelier Row",
    "sub": "Medusa — fashion, multi-market",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "challenge": "Three markets, three currencies and tax rules maintained by hand across disconnected storefronts.",
    "services": "Multi-region configuration, SEO and development.",
    "strategy": "One Medusa backend with regions, currencies and tax providers configured properly, and localised storefronts on top.",
    "execution": "Region and tax configuration, hreflang, feed reconciliation and upgrade catch-up.",
    "result": "Two markets added without new backends, and organic revenue grew in the newest market within six months.",
    "metrics": [
      {
        "value": "3",
        "label": "Markets, one backend"
      },
      {
        "value": "+27%",
        "label": "Organic revenue"
      },
      {
        "value": "-40%",
        "label": "Manual tax work"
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
    <div className="med-card-head">
      <span className="med-tile med-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function MedusaAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero med-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Medusa Agency</Pill>
              <h1>A Medusa Agency for Stores That Want Headless Freedom Without the Overhead</h1>
              <p className="lead">Management, marketing, development and creative for Medusa — an open-source headless commerce platform built on Node.js and TypeScript with modular commerce modules, workflows and an admin dashboard, with the storefront entirely yours to build. We run the trading as well as the technology, and we are honest about what headless freedom costs to operate.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row med-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Medusa audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="med-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-development-hero.webp"
                  alt="Developer editing code on a laptop screen"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="med-hero-stats">
                {heroStats.map((s) => (
                  <div className="med-hero-stat" key={s.label}>
                    <span className="med-hero-stat-icon">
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
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Medusa challenges we solve</h2>
            <p className="lead">Medusa gives you real flexibility — modules, workflows, admin dashboard, store API — which also means configuration choices have operational consequences. Most of what goes wrong is integration sprawl and decisions nobody consciously made.</p>
          </div>
          <div className="med-prob-grid">
            {problems.map((p) => (
              <article className="med-prob-card" key={p.title}>
                <span className="med-tile med-tile-orange med-tile-lg">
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
      <section className="section section-soft med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Medusa services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on Medusa specifically.</p>
          </div>
          <div className="med-services-grid">
            {services.map((s) => (
              <article className="med-service-card" key={s.num}>
                <p className="med-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="med-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">Medusa audit</Link> covers all eight plus the integration inventory and upgrade position.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Medusa store management</h2>
            <p className="lead">Everything that has to happen every week, in every channel and language, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="med-ops-grid">
            {opsCards.map((c) => (
              <article className="med-ops-card" key={c.title}>
                <Image
                  className="med-card-img"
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
          <p className="med-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way Medusa modules, workflows and B2B operations actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Medusa marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On Medusa the first lane has a head start many brands waste: a storefront you fully control, where properly localised category content can be built exactly as search demand requires.</p>
          </div>
          <div className="med-lanes-grid">
            {lanes.map((lane) => (
              <article className="med-lane-card" key={lane.title}>
                <Image
                  className="med-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="med-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="med-lane-label-item">
                      <h4 className="med-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right med-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down med-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="med-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Medusa development &amp; technology</h2>
            <p className="lead">Medusa is open source at its core, so the work is storefront, modules, APIs and upgrades rather than fighting a closed platform — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="med-build-img"
            src="/images/ecommerce-web-design-hero.webp"
            alt="Two people reviewing a design on a desktop screen"
            width={1920}
            height={960}
          />
          <p className="med-build-intro">Ten areas we work in on Medusa. The integration inventory and upgrade position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="med-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="med-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section med-page med-navy">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Medusa CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a multi-language store it leaks in several markets at once. We measure which step and which language leaks most before changing anything.</p>
          </div>
          <div className="med-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="med-journey-item">
                <h4 className="med-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right med-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="med-conv-grid">
            {conversionCards.map((c) => (
              <article className="med-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list med-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="med-closing med-closing-navy">
            Medusa checkout and promotion logic are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Medusa apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every integration is code to maintain and a contract to renew.</p>
          </div>
          <div className="med-stack-grid">
            {stackCards.map((c) => (
              <article className="med-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="med-closing">Every engagement starts with an integration audit. Across recent Medusa stores we have taken on, consolidation typically removes duplicate services and fragile custom code with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Medusa growth process</h2>
            <p className="lead">Six steps. On Medusa the audit has to cover codebase, upgrades and integrations as well as marketing, because a pricing rule or a slow storefront can cap a whole channel's conversion rate.</p>
          </div>
          <div className="med-steps-grid">
            {steps.map((s) => (
              <article className="med-step-card" key={s.num}>
                <p className="med-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="med-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On Medusa the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Medusa services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="med-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`med-compare-row${i % 2 === 1 ? " med-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Medusa agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="med-why-grid">
            {whyUs.map((w, i) => (
              <article className="med-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Medusa results &amp; case studies</h2>
            <p className="lead">Three Medusa engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="med-case-grid">
            {cases.map((c) => (
              <article className="med-case-card" key={c.name}>
                <Image
                  className="med-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="med-case-sub">{c.sub}</p>
                <div>
                  <p className="med-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="med-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="med-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="med-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="med-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="med-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="med-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row med-case-btns">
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
      <section className="section med-page">
        <div className="container">
          <div className="med-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Medusa FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Medusa conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section med-page final-cta-blue med-cta">
        <div className="container">
          <h2>Find out what your Medusa store is costing you</h2>
          <p className="lead">Book a Medusa audit. We will review the store, codebase, upgrade position, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row med-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Medusa audit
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
