import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "X-Cart Agency | Automotive eCommerce Development & Growth",
  description: "X-Cart agency for automotive and general stores: development, management, SEO, PPC and CRO, with honest advice on editions, add-ons and legacy upgrades.",
  alternates: { canonical: "https://dazzlecommerce.com/x-cart-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/x-cart-agency/",
    siteName: "Dazzle Commerce",
    title: "X-Cart Agency | Automotive eCommerce Development & Growth",
    description: "X-Cart agency for automotive and general stores: development, management, SEO, PPC and CRO, with honest advice on editions, add-ons and legacy upgrades.",
  },
  twitter: {
    card: "summary_large_image",
    title: "X-Cart Agency | Automotive eCommerce Development & Growth",
    description: "X-Cart agency for automotive and general stores: development, management, SEO, PPC and CRO, with honest advice on editions, add-ons and legacy upgrades.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much does X-Cart cost?",
    "a": "X-Cart is generally sold by edition and plan — cloud and self-hosted options with different feature sets — and the plan is only part of the bill. Catalog data, fitment feeds, add-ons, implementation and development usually cost more, especially at automotive catalog scale. There is no honest headline number for your case. What we can do is scope the total cost against the revenue the store has to carry, and tell you plainly if a simpler platform would serve you better."
  },
  {
    "q": "Is X-Cart only for automotive parts?",
    "a": "That is where its specialisation now sits — fitment lookup, large structured catalogs and supplier feeds — and it is the strongest reason to choose it. General retailers can run on X-Cart, and many legacy stores do, but if you do not need parts-specific tooling, platforms with larger general ecosystems are often easier to staff and extend. We will tell you which side of that line you are on."
  },
  {
    "q": "X-Cart or Shopify Plus or Adobe Commerce?",
    "a": "Usually the decision turns on catalog shape. X-Cart suits very large, fitment-driven catalogs and trade pricing; Shopify Plus trades control for speed and simplicity; Adobe Commerce is the heavier enterprise option with a larger extension ecosystem. We recommend based on your catalog, markets and internal capability — not on which generates more billable development."
  },
  {
    "q": "How long does an X-Cart implementation take?",
    "a": "Weeks to months depending on scope — discovery, theme development, catalog and fitment data loading, supplier feed and ERP integrations, testing and training. Catalog data quality is usually the long pole. We scope in phases so trading starts on a solid core rather than waiting for every SKU at once."
  },
  {
    "q": "Can you take over an X-Cart store another agency built?",
    "a": "Yes, including legacy versions. Onboarding starts with a documented audit: version and upgrade position, add-on inventory, catalog and fitment data quality, feed jobs, integrations, performance, and tracking reconciliation. You keep that document whether or not we continue together, and it tells us both what we actually inherited."
  },
  {
    "q": "Can you upgrade our old X-Cart version?",
    "a": "Usually, but it is a project, not a button. We inventory customisations and add-ons, decide what the current version does natively, rebuild the rest properly, and test on staging with catalog and order data before anything touches the live store. Sometimes a replatform is honestly cheaper; we will show you both numbers."
  },
  {
    "q": "Can you migrate us to or from X-Cart?",
    "a": "Both directions. Migrations are scoped as projects with URL mapping and redirects, catalog, fitment and pricing data checks, customer and order history, integrations re-pointed, and a rankings-protection plan agreed before anything moves."
  },
  {
    "q": "Who owns the store, the data and the accounts?",
    "a": "You do — the store, the catalog data, the domain, the ad accounts and the email platform, subject to your X-Cart plan terms. We work under our own logins. If we part ways, our access is removed and everything stays with you, documented."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-car",
    "value": "Auto",
    "label": "Parts specialisation"
  },
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Fitment",
    "label": "Year/make/model lookup"
  },
  {
    "icon": "fa-solid fa-chart-column",
    "value": "+24%",
    "label": "Organic revenue"
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "value": "2.0s",
    "label": "Mobile LCP"
  }
];

const heroChecks = [
  "Edition and hosting scoped honestly — cloud versus self-hosted, and which plan, weighed against your catalog size and traffic",
  "Fitment data, catalog feeds and add-ons governed as one system, so the right part reaches the right vehicle",
  "Reporting by category, vehicle segment and margin, so assortment decisions rest on numbers rather than enthusiasm"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-car",
    "title": "Fitment data you cannot trust",
    "body": "Year/make/model data with gaps and errors, so shoppers order parts that do not fit and returns follow."
  },
  {
    "icon": "fa-solid fa-puzzle-piece",
    "title": "Add-on sprawl",
    "body": "Dozens of add-ons, half overlapping, slowing the store and complicating every upgrade."
  },
  {
    "icon": "fa-solid fa-arrow-up-from-bracket",
    "title": "Legacy version, stuck",
    "body": "An old X-Cart version nobody dares upgrade because customisations were never documented."
  },
  {
    "icon": "fa-solid fa-sack-dollar",
    "title": "Edition cost, unclear return",
    "body": "A higher plan or cloud contract signed before anyone checked which features you actually use."
  },
  {
    "icon": "fa-solid fa-database",
    "title": "Catalog feeds gone stale",
    "body": "Supplier feeds imported once and never refreshed, so prices and availability drift from reality."
  },
  {
    "icon": "fa-solid fa-gauge-high",
    "title": "Slow catalog pages",
    "body": "A million-SKU catalog on undersized hosting, with category pages timing out at peak."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "SEO lost in the catalog",
    "body": "Duplicate part pages, thin descriptions and canonical chaos across fitment variations."
  },
  {
    "icon": "fa-solid fa-cart-arrow-down",
    "title": "Checkout friction",
    "body": "Freight, core charges and delivery options explained too late, so carts die at payment."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock that disagrees",
    "body": "Supplier, warehouse and storefront availability drifting apart, so cancellations follow."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "B2B rules in spreadsheets",
    "body": "Trade pricing, approvals and quotes maintained outside the platform bought to handle them."
  },
  {
    "icon": "fa-solid fa-rotate-right",
    "title": "One-and-done customers",
    "body": "Strong acquisition, weak repeat. No lifecycle automation by vehicle or segment."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Split vendors",
    "body": "A development agency, a catalog provider and a marketing freelancer each owning a slice and nobody owning the outcome."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "X-Cart Management",
    "href": "/ecommerce-management/",
    "body": "Day-to-day store, catalog, merchandising and channel management on a documented weekly rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-bullhorn",
    "title": "X-Cart Marketing",
    "href": "/ecommerce-marketing/",
    "body": "Integrated acquisition and growth across search, paid, social, email and content, planned per channel and market."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "X-Cart SEO",
    "href": "/ecommerce-seo/",
    "body": "Technical, category and product optimization in every language and channel you sell in."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "X-Cart PPC & Paid Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Google Search, Shopping, Performance Max and Meta, running off product feeds that are actually maintained."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "X-Cart CRO",
    "href": "/conversion-rate-optimization/",
    "body": "Product pages, search, cart and checkout optimization, tested rather than assumed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "X-Cart Email & Retention",
    "href": "/email-retention-marketing/",
    "body": "Lifecycle marketing and automation by segment and market, so the second order is cheaper than the first."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-code",
    "title": "X-Cart Development",
    "href": "/ecommerce-development/",
    "body": "Theme and extension development, API integrations, upgrades and the performance work self-hosted commerce demands."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-camera",
    "title": "X-Cart Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Product, campaign and category content, localized properly rather than translated at the last minute."
  }
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Products & Catalog",
    "img": "/images/aus-ind-auto.webp",
    "alt": "Mechanic inspecting a car engine with the bonnet open",
    "items": [
      "Part, variant and pricing updates across categories and suppliers",
      "Fitment data, attributes and categories kept to a defined taxonomy",
      "Merchandising — related parts, kits and required accessories",
      "Media management and image quality checks"
    ]
  },
  {
    "icon": "fa-solid fa-sliders",
    "title": "Store Operations",
    "img": "/images/ecommerce-audit-ux.webp",
    "alt": "Seller working on a laptop in a sneaker store beside a paper bag",
    "items": [
      "Promotions, taxes and shipping methods per region and freight class",
      "Trade pricing, customer groups and approval configuration",
      "Layouts, pages and menus for retail and wholesale audiences"
    ]
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Orders & Fulfilment",
    "img": "/images/b2b-hero.webp",
    "alt": "Warehouse aisle with tall racking, stacked boxes and a forklift",
    "items": [
      "Order statuses, supplier orders and payment states monitored",
      "Carrier, freight and delivery-promise configuration",
      "Returns, core charges and exception handling reviewed daily"
    ]
  },
  {
    "icon": "fa-solid fa-chart-column",
    "title": "Reporting",
    "img": "/images/ecommerce-audit-paid.webp",
    "alt": "Laptop screen showing a realtime analytics overview with bar charts",
    "items": [
      "Sales by category, vehicle segment, supplier and product with period comparison",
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
    "img": "/images/ecommerce-audit-hero.webp",
    "alt": "Team reviewing printed bar charts and reports at a desk",
    "body": "Qualified sessions from vehicle-and-part searches, with category and fitment content written for that intent rather than generic descriptions."
  },
  {
    "labels": [
      "CRO",
      "UX",
      "Product pages"
    ],
    "title": "Conversion",
    "img": "/images/conversion-rate-optimization-hero.webp",
    "alt": "Illustrated checkout panel showing a payment form and pay button",
    "body": "More of that traffic buying, from research-led work on fitment lookup, product pages, search and a checkout that explains freight and core charges early."
  },
  {
    "labels": [
      "Email",
      "SMS",
      "Retention"
    ],
    "title": "Repeat Revenue",
    "img": "/images/ret-email.webp",
    "alt": "Hand holding a phone showing an email inbox beside a coffee cup",
    "body": "Second and third orders won by vehicle and segment — service intervals, seasonal parts, trade reorders — without paying for the click again."
  }
];

const buildItemsA = [
  "X-Cart implementation support — edition, hosting and phased launch planning",
  "Theme development and storefront customization with performance budgets",
  "Fitment data setup — year/make/model lookup, garage and compatibility checks",
  "Migrations from legacy X-Cart versions, WooCommerce, Magento and custom platforms",
  "B2B configuration — trade pricing, approvals and quote flows"
];

const buildItemsB = [
  "Catalog and supplier feed integrations — pricing, availability and fitment refresh",
  "API and system integrations — ERP, WMS, POS, CRM and payments",
  "Custom add-on development where the marketplace genuinely cannot do the job",
  "Performance optimization for large catalogs — caching, search and Core Web Vitals",
  "Upgrade management, staging workflow, monitoring and incident response"
];

const journeyLabels = ["Homepage", "Category", "Product", "Cart", "Checkout", "Purchase"];

const conversionCards: { title: string; items: string[] }[] = [
  {
    "title": "Discovery",
    "items": [
      "Navigation and category structure by vehicle and part type",
      "Fitment lookup and garage that stay fast at catalog scale",
      "Category page layout, filters and sort logic"
    ]
  },
  {
    "title": "Product",
    "items": [
      "Product page structure and compatibility messaging",
      "Stock, lead-time and delivery messaging",
      "Trust elements — warranty, returns and core-charge clarity"
    ]
  },
  {
    "title": "Mobile & Cart",
    "items": [
      "Mobile UX, tap targets and sticky add-to-cart",
      "Cart behaviour across freight and core-charge rules",
      "Required accessories and kits that do not interrupt the flow"
    ]
  },
  {
    "title": "Checkout & Testing",
    "items": [
      "Checkout fields, payment options and delivery clarity per region",
      "A/B testing with a stated hypothesis and a stop rule",
      "Rollout monitoring and documentation"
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
    "body": "Store, catalog, SEO, paid media, CRO and retention, plus catalog data, add-ons and upgrade position. You keep the document either way."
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
    "goal": "Launch on X-Cart",
    "fit": "Implementation support — edition and hosting choice, catalog and fitment setup, integration setup, launch checklist and post-launch monitoring."
  },
  {
    "goal": "Fix fitment and returns",
    "fit": "Catalog data clean-up — fitment coverage, compatibility checks and product content that prevents wrong-part orders."
  },
  {
    "goal": "Grow organic sales",
    "fit": "X-Cart SEO — technical foundation, duplicate control and category optimization across the catalog."
  },
  {
    "goal": "Generate sales quickly",
    "fit": "PPC & Shopping — feed hygiene first, then Search, Shopping and Performance Max structured for margin."
  },
  {
    "goal": "Improve conversion rate",
    "fit": "X-Cart CRO — research, prioritised hypotheses and testing across fitment, product, cart and checkout."
  },
  {
    "goal": "Increase repeat purchases",
    "fit": "Email & retention — lifecycle flows by vehicle, service interval and trade segment."
  },
  {
    "goal": "Fix upgrades and add-ons",
    "fit": "Technical clean-up — add-on consolidation, legacy upgrade planning and performance work on staging first."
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
  "On X-Cart these three are inseparable. Here they sit in one team, so the fitment fix and the campaign change happen in the same week.",
  "If X-Cart is the wrong fit for your catalog or team — including when you do not sell parts at all — we will say so and recommend the simpler platform instead.",
  "We report contribution after ad spend and COGS, by channel and market — not just ROAS. Less flattering, more useful.",
  "One agreed measurement setup, so analytics, X-Cart and the ad platforms are reconciled before anyone argues about performance.",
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
    "name": "Torque & Trail",
    "sub": "X-Cart — off-road parts retailer",
    "img": "/images/aus-ind-auto.webp",
    "alt": "Mechanic inspecting a car engine with the bonnet open",
    "challenge": "Fitment gaps sending shoppers to competitors, and wrong-part returns eating the margin on the orders that did land.",
    "services": "Catalog data, X-Cart development and SEO.",
    "strategy": "Fix fitment coverage first, then rebuild category content around vehicle-and-part search intent.",
    "execution": "Fitment data clean-up, garage and compatibility UX, category content rewrite and feed refresh automation.",
    "result": "Organic revenue up 24% in six months and wrong-part returns down sharply.",
    "metrics": [
      {
        "value": "+24%",
        "label": "Organic revenue"
      },
      {
        "value": "-33%",
        "label": "Wrong-part returns"
      },
      {
        "value": "2.0s",
        "label": "Mobile LCP"
      }
    ]
  },
  {
    "name": "Meridian Auto Supply",
    "sub": "X-Cart — B2B parts wholesale",
    "img": "/images/b2b-capabilities.webp",
    "alt": "Stacked cardboard boxes and packaging rolls on wooden pallets",
    "challenge": "Trade pricing in spreadsheets, quotes by email, and a wholesale setup nobody had finished configuring.",
    "services": "B2B configuration, integrations and management.",
    "strategy": "Configure trade pricing, approvals and quote flows properly, and connect the ERP so prices stop drifting.",
    "execution": "Customer-group pricing build, ERP integration, account migration and approval workflow training.",
    "result": "Manual quote handling fell sharply and trade repeat ordering moved online within one quarter.",
    "metrics": [
      {
        "value": "-39%",
        "label": "Manual quotes"
      },
      {
        "value": "+25%",
        "label": "Trade repeat rate"
      },
      {
        "value": "ERP",
        "label": "Prices synced"
      }
    ]
  },
  {
    "name": "Classic Carb Co",
    "sub": "X-Cart — legacy upgrade rescue",
    "img": "/images/aut-hero.webp",
    "alt": "Mechanic working under an open car bonnet in a workshop",
    "challenge": "A legacy X-Cart version, undocumented customisations, and a storefront slow enough to hurt rankings and conversion.",
    "services": "Development, CRO and email & retention.",
    "strategy": "Consolidate add-ons, plan the version upgrade in stages, then fix the product-page experience the speed work exposed.",
    "execution": "Add-on audit and removal, staged upgrade programme, catalog performance work and nine lifecycle flows.",
    "result": "Mobile load time nearly halved, a sustainable upgrade path restored, repeat rate up within two quarters.",
    "metrics": [
      {
        "value": "-44%",
        "label": "Mobile load time"
      },
      {
        "value": "13",
        "label": "Add-ons removed"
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
    <div className="xct-card-head">
      <span className="xct-tile xct-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function XCartAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero xct-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">X-Cart Agency</Pill>
              <h1>An X-Cart Agency for Parts Stores That Live or Die on Fitment</h1>
              <p className="lead">Management, marketing, development and creative for X-Cart — the PHP platform that has specialised in automotive parts commerce, with catalog and fitment tooling general platforms bolt on badly — run by a team that owns the trading as well as the technology.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row xct-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a X-Cart audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="xct-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aut-hero.webp"
                  alt="Mechanic working under an open car bonnet in a workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="xct-hero-stats">
                {heroStats.map((s) => (
                  <div className="xct-hero-stat" key={s.label}>
                    <span className="xct-hero-stat-icon">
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
      <section className="section xct-page">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>X-Cart challenges we solve</h2>
            <p className="lead">X-Cart gives automotive sellers tooling general platforms treat as an afterthought — fitment lookup, huge catalogs, supplier feeds. That specialisation is the point, and also the risk: most X-Cart problems are catalog data and legacy customisations nobody governed.</p>
          </div>
          <div className="xct-prob-grid">
            {problems.map((p) => (
              <article className="xct-prob-card" key={p.title}>
                <span className="xct-tile xct-tile-orange xct-tile-lg">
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
      <section className="section section-soft xct-page">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our X-Cart services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page where the method lives — this page is about how they behave on X-Cart specifically.</p>
          </div>
          <div className="xct-services-grid">
            {services.map((s) => (
              <article className="xct-service-card" key={s.num}>
                <p className="xct-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="xct-closing">
            Not sure where the money is leaking? A{" "}
            <Link href="/contact/">X-Cart audit</Link> covers all eight plus catalog data, add-ons and upgrade position.
            Package detail is on the <Link href="/pricing/">pricing page</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft xct-page">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>X-Cart store management</h2>
            <p className="lead">Everything that has to happen every week, in every channel and market, whether or not anyone has time for it. Documented, scheduled and visible to you on a shared board.</p>
          </div>
          <div className="xct-ops-grid">
            {opsCards.map((c) => (
              <article className="xct-ops-card" key={c.title}>
                <Image
                  className="xct-card-img"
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
          <p className="xct-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to the way X-Cart catalogs, fitment data and add-ons actually behave.
          </p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section xct-page">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>X-Cart marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. On X-Cart the first lane has a head start many parts sellers waste: fitment-led search demand — shoppers looking for a part for their exact vehicle — that rewards structured catalog content.</p>
          </div>
          <div className="xct-lanes-grid">
            {lanes.map((lane) => (
              <article className="xct-lane-card" key={lane.title}>
                <Image
                  className="xct-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="xct-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="xct-lane-label-item">
                      <h4 className="xct-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right xct-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down xct-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="xct-closing">
            Detail on each lane lives on{" "}
            <Link href="/ecommerce-marketing/">eCommerce marketing</Link>,{" "}
            <Link href="/conversion-rate-optimization/">CRO</Link> and{" "}
            <Link href="/email-retention-marketing/">email &amp; retention</Link>.
          </p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft xct-page">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>X-Cart development &amp; technology</h2>
            <p className="lead">X-Cart is built for large, structured catalogs, so the work is fitment data, feeds, add-ons and upgrades rather than fighting a generalist platform — planned around the operation the business has to run commercially.</p>
          </div>
          <Image
            className="xct-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="xct-build-intro">Ten areas we work in on X-Cart. The add-on inventory, catalog data quality and upgrade position are where most engagements start, because they are usually where cost and risk quietly accumulate.</p>
          <div className="xct-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="xct-closing">
            The full engineering process, stack and QA approach sits on our{" "}
            <Link href="/ecommerce-development/">eCommerce development &amp; technology</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section xct-page xct-navy">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>X-Cart CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks, and on a parts store it leaks at fitment first: a shopper unsure the part fits does not buy. We measure which step leaks most before changing anything.</p>
          </div>
          <div className="xct-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="xct-journey-item">
                <h4 className="xct-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right xct-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="xct-conv-grid">
            {conversionCards.map((c) => (
              <article className="xct-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list xct-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="xct-closing xct-closing-navy">
            X-Cart checkout and shipping rules are configurable enough to help or to hurt. We change them against evidence, using the method on the{" "}
            <Link href="/conversion-rate-optimization/">CRO page</Link>.
          </p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section xct-page">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>X-Cart apps &amp; integrations</h2>
            <p className="lead">We are vendor-neutral. The right stack is the smallest one that does the job — every extension is code to update and a contract to renew.</p>
          </div>
          <div className="xct-stack-grid">
            {stackCards.map((c) => (
              <article className="xct-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="xct-closing">Every engagement starts with an add-on, feed and integration audit. Across recent X-Cart stores we have taken on, consolidation typically removes duplicate add-ons and stale feed jobs with no loss of function.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft xct-page">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our X-Cart growth process</h2>
            <p className="lead">Six steps. On X-Cart the audit has to cover catalog data, add-ons and upgrade position as well as marketing, because bad fitment data can cap a whole category's conversion rate.</p>
          </div>
          <div className="xct-steps-grid">
            {steps.map((s) => (
              <article className="xct-step-card" key={s.num}>
                <p className="xct-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="xct-closing">The audit covers store, SEO, paid media, CRO, retention and technology together. On X-Cart the constraint is as often configuration as it is traffic.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section xct-page">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>X-Cart services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most stores need two of these, not all eight.</p>
          </div>
          <div className="xct-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`xct-compare-row${i % 2 === 1 ? " xct-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft xct-page">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your X-Cart agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="xct-why-grid">
            {whyUs.map((w, i) => (
              <article className="xct-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section xct-page">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>X-Cart results &amp; case studies</h2>
            <p className="lead">Three X-Cart engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="xct-case-grid">
            {cases.map((c) => (
              <article className="xct-case-card" key={c.name}>
                <Image
                  className="xct-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="xct-case-sub">{c.sub}</p>
                <div>
                  <p className="xct-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="xct-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="xct-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="xct-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="xct-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="xct-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="xct-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row xct-case-btns">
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
      <section className="section xct-page">
        <div className="container">
          <div className="xct-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>X-Cart FAQs</h2>
            <p className="lead">
              Eight questions that come up in most X-Cart conversations. More on{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section xct-page final-cta-blue xct-cta">
        <div className="container">
          <h2>Find out what your X-Cart store is costing you</h2>
          <p className="lead">Book an X-Cart audit. We will review the store, catalog and fitment data, add-ons, upgrade position, integrations, SEO, paid media, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row xct-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a X-Cart audit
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
